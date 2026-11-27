"use client";

import { useEffect } from "react";

// Marks the element the address points at (/work#vaultly) with
// data-arrived, so CSS can show where you landed. Moving between pages of the
// site doesn't reload, and then the browser leaves CSS's :target unset.
export function MarkArrival() {
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    const element = id ? document.getElementById(id) : null;
    if (element) element.dataset.arrived = "";
  }, []);
  return null;
}
