---
title: The file changed on disk, but not in the container
date: 2026-11-27
summary: After a key rotation the host still trusted only the old key, because a container was holding on to a file that had already been replaced.
evidence: "Found during a live key rotation on a real host. The fix was checked by comparing inodes across two installs."
---

We rotated a signing key, updated the file that lists which keys to trust, and the host went on trusting only the old one. The file on disk was right. The container reading it disagreed.

## The setup

Part of a platform I work on runs a small agent on someone else's Linux server, in a container. The agent only runs commands the platform has signed, and it learns which signing keys to trust from a file on the host, mounted into the container on its own.

Rotating a key without downtime works by trusting both keys for a while. The installer rewrites the trusted-key file with the old key and the new one, and the agent picks it up.

After one rotation, the host still trusted only the old key. The file on the host listed both keys. The container was still reading a version with one.

## A name is not a file

On Linux, a file and its name are separate things. The file is an **inode**: the data, its size, its permissions. A name in a directory is just an entry pointing at an inode.

> margin: the container never had the name. It had the file the name pointed to when it started.

When you mount a single file into a container, Docker binds that inode to the path inside the container. It doesn't keep looking the name up on the host. It holds on to the file the name pointed at when the mount was made.

There are two ways to change what a file says:

- **Write in place.** Open the existing file, truncate it, write the new content. Same inode, so everything holding it sees the change.
- **Replace it.** Write a new file next to it, then rename it over the old name. This is what many tools do, because the rename is atomic and nobody ever reads a half-written file. But the new content lives in a new inode. The name now points at it, and anything still holding the old inode keeps the old content.

![Before: the name trusted-keys on the host and the path inside the container both point at the same file, holding the old key. After the file is replaced, the host's name points at a new file with both keys, while the container still holds the old file with only the old key.](diagram:bind-inode "Replacing a file moves the name to a new file. The container is still holding the old one.")

The installer replaced the file. The host's name moved on to the new inode, with both keys. The running container was still bound to the old inode, which stays alive as long as something holds it, with only the old key.

## Seeing it for yourself

On a Linux machine with Docker:

```sh
echo one > key.pem
docker run -d --name demo \
  -v "$PWD/key.pem:/key.pem:ro" alpine sleep 600

echo two > key.pem                         # written in place
docker exec demo cat /key.pem              # two

echo three > key.new && mv key.new key.pem # replaced
docker exec demo cat /key.pem              # still two
cat key.pem                                # three
```

`ls -i key.pem` before and after the `mv` shows the inode number change.

## The fix

Any file mounted into a container on its own is now written in place, never replaced. The container sees every change, and a rotation takes effect as it should.

Writing in place gives up one thing: a reader could catch the file half-written. Another way out is to mount the directory instead of the file. A directory mount follows renames inside it, so atomic replacement works again.

## What I took from it

- A path is a name, not a file. Anything that holds a file open, or has it mounted, holds the file, not the name.
- "Atomic replace" and "mounted on its own" don't mix. Pick one.
- When the host and the container disagree about a file, compare inode numbers before anything else.

This came from the [AI agent governance platform](/work/agent-governance). The same installer also gave me [umask 077 and the file nobody could read](/notes/umask-077).
