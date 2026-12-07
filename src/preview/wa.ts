// Web Awesome controls for the builder panel (Tracey, 2026-12-05). Free core, MIT license.
// Bundled into preview.js by scripts/build-preview.ts, so nothing loads from outside servers.
// Only the controls the panel uses are imported. Theme colors live in site/builder.css.
//
// Icons: Web Awesome draws its own small icons (menu arrows, tab scroll arrows, close marks)
// from its "system" library, and any <wa-icon> from its "default" library, which would load
// from Font Awesome's servers. Both point at Phosphor here, bundled as text. A system icon
// with no Phosphor match falls back to Web Awesome's own inline copy.
import "@awesome.me/webawesome/dist/components/tab-group/tab-group.js";
import "@awesome.me/webawesome/dist/components/tab/tab.js";
import "@awesome.me/webawesome/dist/components/tab-panel/tab-panel.js";
import "@awesome.me/webawesome/dist/components/select/select.js";
import "@awesome.me/webawesome/dist/components/option/option.js";
import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/button-group/button-group.js";
import "@awesome.me/webawesome/dist/components/details/details.js";
import "@awesome.me/webawesome/dist/components/slider/slider.js";
import "@awesome.me/webawesome/dist/components/switch/switch.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */
import { registerIconLibrary } from "@awesome.me/webawesome/dist/components/icon/library.js";
import system from "@awesome.me/webawesome/dist/components/icon/library.system.js";

import caretDown from "@phosphor-icons/core/assets/regular/caret-down.svg";
import caretUp from "@phosphor-icons/core/assets/regular/caret-up.svg";
import caretLeft from "@phosphor-icons/core/assets/regular/caret-left.svg";
import caretRight from "@phosphor-icons/core/assets/regular/caret-right.svg";
import check from "@phosphor-icons/core/assets/regular/check.svg";
import x from "@phosphor-icons/core/assets/regular/x.svg";
import xCircle from "@phosphor-icons/core/assets/regular/x-circle.svg";
import minus from "@phosphor-icons/core/assets/regular/minus.svg";
import plus from "@phosphor-icons/core/assets/regular/plus.svg";
import eye from "@phosphor-icons/core/assets/regular/eye.svg";
import eyeSlash from "@phosphor-icons/core/assets/regular/eye-slash.svg";
import grip from "@phosphor-icons/core/assets/regular/dots-six-vertical.svg";
import dots from "@phosphor-icons/core/assets/regular/dots-three.svg";
import arrowUp from "@phosphor-icons/core/assets/regular/arrow-up.svg";
import arrowDown from "@phosphor-icons/core/assets/regular/arrow-down.svg";
import arrowLeft from "@phosphor-icons/core/assets/regular/arrow-left.svg";
import arrowRight from "@phosphor-icons/core/assets/regular/arrow-right.svg";
import trash from "@phosphor-icons/core/assets/regular/trash.svg";
import pencil from "@phosphor-icons/core/assets/regular/pencil-simple.svg";
import undo from "@phosphor-icons/core/assets/regular/arrow-counter-clockwise.svg";
// Words toolbar (2026-12-07).
import textB from "@phosphor-icons/core/assets/regular/text-b.svg";
import textItalic from "@phosphor-icons/core/assets/regular/text-italic.svg";
import textUnderline from "@phosphor-icons/core/assets/regular/text-underline.svg";
import textAa from "@phosphor-icons/core/assets/regular/text-aa.svg";
import textAlignLeft from "@phosphor-icons/core/assets/regular/text-align-left.svg";
import textAlignCenter from "@phosphor-icons/core/assets/regular/text-align-center.svg";
import textAlignRight from "@phosphor-icons/core/assets/regular/text-align-right.svg";
import textAlignJustify from "@phosphor-icons/core/assets/regular/text-align-justify.svg";

// Names Web Awesome and the panel use, mapped to Phosphor.
const PHOSPHOR: Record<string, string> = {
  "chevron-down": caretDown,
  "chevron-up": caretUp,
  "chevron-left": caretLeft,
  "chevron-right": caretRight,
  check,
  xmark: x,
  "circle-xmark": xCircle,
  minus,
  plus,
  eye,
  "eye-slash": eyeSlash,
  "grip-vertical": grip,
  ellipsis: dots,
  "arrow-up": arrowUp,
  "arrow-down": arrowDown,
  "arrow-left": arrowLeft,
  "arrow-right": arrowRight,
  trash,
  pencil,
  undo,
  "text-b": textB,
  "text-italic": textItalic,
  "text-underline": textUnderline,
  "text-aa": textAa,
  "text-align-left": textAlignLeft,
  "text-align-center": textAlignCenter,
  "text-align-right": textAlignRight,
  "text-align-justify": textAlignJustify,
};
const uri = (svg: string): string => `data:image/svg+xml,${encodeURIComponent(svg)}`;

registerIconLibrary("system", {
  resolver: (name, family, variant, autoWidth) => (PHOSPHOR[name] ? uri(PHOSPHOR[name]) : system.resolver(name, family, variant, autoWidth)),
  mutator: (svg) => svg.setAttribute("fill", "currentColor"),
});
registerIconLibrary("default", {
  resolver: (name) => uri(PHOSPHOR[name] ?? PHOSPHOR.ellipsis!),
  mutator: (svg) => svg.setAttribute("fill", "currentColor"),
});

// Web Awesome's dark colors follow the site's: the page turns dark with the system setting.
const dark = matchMedia("(prefers-color-scheme: dark)");
const followDark = () => document.documentElement.classList.toggle("wa-dark", dark.matches);
followDark();
dark.addEventListener("change", followDark);
