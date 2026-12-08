import type { LayoutSection, PartPick, ThemeSpec } from "../spec/schema";
import { dropUnpicked, slotKey, storeBox, type LayoutSpec, type SlotArrangement } from "../spec/arrangement";

// A valid sample spec for tests. Not a real skin.
export function sampleSpec(): ThemeSpec {
  return {
    specVersion: 3,
    libraryVersion: 2,
    skinName: "Sample",
    board: { name: "Sample Board", tagline: "A test board" },
    images: {},
    fields: { pronouns: 3, age: 4 },
    boardPremium: false,
    tokens: {
      themes: {
        defaultTheme: "dark",
        dark: {
          background: "#121417",
          surface: "#1c1f24",
          surfaceAlt: "#24282e",
          text: "#e8e6e3",
          textMuted: "#b4b0aa",
          accent: "#c9a227",
          onAccent: "#121417",
          link: "#e3c766",
          border: "#3a3f47",
        },
        light: {
          background: "#f6f4f0",
          surface: "#ffffff",
          surfaceAlt: "#efece6",
          text: "#1d1b18",
          textMuted: "#55504a",
          accent: "#7a5c00",
          onAccent: "#ffffff",
          link: "#6b4f00",
          border: "#d8d3ca",
        },
      },
      typography: {
        headingFont: "Cormorant Garamond",
        bodyFont: "Inter",
        baseSizePx: 15,
        scaleRatio: 1.2,
      },
      shape: { radiusPx: 6, borderWidthPx: 1, shadow: "soft", density: "cozy" },
      ornament: { family: "filigree", amount: 0.4, seed: 7 },
      forumImages: { style: "auto", shape: "auto", focus: "center", place: "auto" },
      extras: { fontSizeToggle: true, groupTheming: "names", prefixStyle: "pill", statSystem: false },
      groupColors: {},
      backgroundDim: { light: { brightness: 1, saturation: 1 }, dark: { brightness: 0.25, saturation: 0.4 } },
      panelOpacity: { light: { card: 0.85, panel: 0.8 }, dark: { card: 0.85, panel: 0.8 } },
      prefixes: [],
    },
    parts: {
      header: { part: "header.slim", modifiers: {} },
      navigation: { part: "navigation.topbar", modifiers: { sticky: true } },
      index: { part: "index.rows", modifiers: { subforums: "inline" } },
      postRow: { part: "postRow.portrait-left", modifiers: { alternate: false } },
      profile: { part: "profile.tabbed", modifiers: {} },
      topicList: { part: "topicList.table", modifiers: {} },
      memberList: { part: "memberList.table", modifiers: {} },
      boardStats: { part: "boardStats.full", modifiers: {} },
    },
  };
}

// Picks a part for a section and stores its arrangements as version 3 boxes (tests only).
export function pickWith<S extends LayoutSpec>(spec: S, section: LayoutSection, part: string, slots: Record<string, SlotArrangement> = {}, modifiers: PartPick["modifiers"] = {}): S {
  spec.parts[section] = { part, modifiers };
  dropUnpicked(spec);
  for (const [slot, a] of Object.entries(slots)) storeBox(spec, slotKey(part, slot), a);
  return spec;
}
