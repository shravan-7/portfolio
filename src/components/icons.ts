import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Download, Moon, Sun, X } from "lucide";

// The icons the site draws, by the class name lucide gives each.
export const ICONS = {
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  check: Check,
  "chevron-down": ChevronDown,
  download: Download,
  moon: Moon,
  sun: Sun,
  x: X,
};

export type IconName = keyof typeof ICONS;
