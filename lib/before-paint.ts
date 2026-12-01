import { TAB_ICONS } from "@/lib/tab-icon";

// Runs before the first paint, so the theme never flashes, and puts in the
// tab's icon for the theme on screen (the theme switch keeps it in step after
// that). It also opens folded sections (the résumé) before printing, so a
// printed page carries all of it.
export const BEFORE_PAINT = `(function(){var r=document.documentElement;r.dataset.js="";try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")r.dataset.theme=t}catch(e){}var i=document.createElement("link");i.rel="icon";i.type="image/svg+xml";i.dataset.tabIcon="";i.href=${JSON.stringify(TAB_ICONS)}[r.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")];document.head.appendChild(i);addEventListener("beforeprint",function(){document.querySelectorAll("details").forEach(function(d){d.open=true})})})()`;
