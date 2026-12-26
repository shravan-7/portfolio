---
title: umask 077 and the file nobody could read
date: 2026-11-23
summary: An installer worked everywhere except on the one machine that was set up carefully.
evidence: "Found on a fresh test server set up with umask 077."
---

The installer worked on every machine I tried, until it met one that had been set up carefully.

## An agent on someone else’s server

Part of a platform I work on runs a small agent on someone else’s Linux server. An install script, run as root, creates the agent’s folders and config files. The agent itself runs in a container as an ordinary user, uid 1000.

On a fresh test server the agent started, tried to read its own identity file, and got:

```text
Permission denied
```

Same script and same version as everywhere else. The only difference was the machine.

## What umask actually does

When a program creates a file, it asks for a set of permissions, usually `666` for files (read and write for everyone) and `777` for folders. The kernel doesn’t grant that as asked. It first removes the bits in the process’s **umask**.

- With the common umask `022`, a new file is `644` (others can read) and a new folder is `755`.
- A hardened server often uses `077`. Then a new file is `600` and a new folder is `700`: only the owner can get in.

![A file asks for 666, read and write for owner, group and others. A umask of 077 removes every group and other bit, leaving 600: only the owner can read or write.](diagram:umask "The umask only ever takes permissions away.")

> margin: a script that never mentions umask still depends on it.

The umask isn’t stored in your script. Every process inherits it from whatever started it.

## Why it broke

The script ran as root under `077`, and did two ordinary things:

1. `install -d -m 755 config/gateways` created the folder path. The `-m 755` applies only to the last folder. The parent folders it creates along the way get the umask’s mode, which here meant `700`, owned by root.
2. `printf '...' > config/gateways/identity` wrote a file with the default permissions, minus `077`: `600`, owned by root.

So the agent, running as uid 1000, couldn’t get through a folder only root could enter, to reach a file only root could read. On every machine I’d tested before, the umask was `022`, so the same steps happened to produce readable files.

## One line, and a catch

One line at the top of the script:

```sh
umask 022
```

Files that really must be private, like keys, already set their own mode explicitly, so they stayed private. Everything else became readable by the agent, whatever the host’s settings.

The catch: re-running the fixed script doesn’t repair a machine installed with the old one, because creating a folder that already exists leaves its permissions alone. Those hosts need the old folders removed and the install run again.

## Inputs nobody wrote down

> margin: every other machine had the bug too. It just didn’t show.

- A script inherits more than its arguments. umask, locale, `PATH` and the working directory are all inputs you didn’t write down.
- If a permission matters, set it explicitly. Don’t rely on whatever the machine’s defaults happen to be.
- Test on a machine that’s been set up more carefully than yours. The careful machines find the assumptions.

This came from the [AI agent governance platform](/work/agent-governance). The same installer also gave me [the file that changed on disk, but not in the container](/notes/bind-mount-inode).
