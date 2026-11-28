"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { HashChainLab } from "@/components/HashChainLab";

// A drawing written as ![…](lab:name) in Markdown is a figure that can be
// played with. The figure ships with its still drawing, so it reads without
// scripts; once the page has loaded, the working version takes its place.
// It needs the browser's own SHA-256 and signing, so without them the still
// drawing stays.
export function Labs() {
  const [mounts, setMounts] = useState<HTMLElement[]>([]);

  useEffect(() => {
    if (!window.crypto?.subtle) return;
    const figures = [...document.querySelectorAll<HTMLElement>("figure[data-lab='hash-chain']")];
    const added = figures.map((figure) => {
      const mount = document.createElement("div");
      mount.className = "lab-mount";
      figure.querySelector(".diagram-frame")?.after(mount);
      figure.dataset.labReady = "";
      return mount;
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the mounts only exist once the HTML is in the page
    setMounts(added);
    return () => {
      added.forEach((mount) => mount.remove());
      figures.forEach((figure) => delete figure.dataset.labReady);
    };
  }, []);

  return mounts.map((mount, i) => createPortal(<HashChainLab />, mount, `lab-${i}`));
}
