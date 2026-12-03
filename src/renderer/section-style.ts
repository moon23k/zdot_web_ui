import { SYSTEM_FONT } from "../theme/system";
import type { SectionFont, SectionPart, SectionPhotoRatio, SectionStyle, SectionTextStyle } from "../types";

type FontLoad = { family: string; weights: number[] };

export const SECTION_FONTS: Record<SectionFont, { family: string; load: FontLoad[] }> = {
  gothic: { family: SYSTEM_FONT, load: [] },
  serif: { family: '"Noto Serif KR", serif', load: [{ family: "Noto Serif KR", weights: [400, 600, 700] }] },
  round: { family: '"Sunflower", "Noto Sans KR", sans-serif', load: [{ family: "Sunflower", weights: [500, 700] }, { family: "Noto Sans KR", weights: [400, 700] }] },
  hand: { family: '"Gaegu", "Noto Sans KR", sans-serif', load: [{ family: "Gaegu", weights: [400, 700] }, { family: "Noto Sans KR", weights: [400, 700] }] },
};

const STEP = 1.125;

const PAD = ["", "16px", "24px", "32px", "48px"];

const SHADOW = ["", "0px 1px 2px rgba(0, 0, 0, 0.08)", "0px 4px 12px rgba(0, 0, 0, 0.12)", "0px 1px 2px rgba(17, 24, 39, 0.06), 0px 8px 20px rgba(17, 24, 39, 0.1)"];

const RATIO: Record<Exclude<SectionPhotoRatio, "original">, string> = {
  "1:1": "1 / 1",
  "4:5": "4 / 5",
  "4:3": "4 / 3",
  "3:2": "3 / 2",
  "16:9": "16 / 9",
  "9:16": "9 / 16",
};

const SHAPE = { rect: "0px", round: "20px", arch: "9999px 9999px 0px 0px", circle: "50%" } as const;

const HEX = /^#[0-9a-fA-F]{6}$/;

const BRIGHT: Record<-2 | -1 | 1 | 2, string> = { [-2]: "0.7", [-1]: "0.85", 1: "1.15", 2: "1.3" };

const PARTS: readonly SectionPart[] = ["title", "body", "photo"];

function tinted(hex: string, alpha: number | null | undefined): string {
  if (typeof alpha !== "number" || alpha >= 100) return hex;
  const level = Math.max(0, Math.round(alpha)) / 100;
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${level})`;
}

export const SECTION_STYLE_VARS = [
  "--sec-title-font",
  "--sec-title-color",
  "--sec-title-scale",
  "--sec-title-align",
  "--sec-body-font",
  "--sec-body-color",
  "--sec-body-scale",
  "--sec-body-align",
  "--sec-box-bg",
  "--sec-box-border",
  "--sec-box-radius",
  "--sec-box-pad",
  "--sec-box-shadow",
  "--sec-photo-ratio",
  "--sec-photo-radius",
  "--sec-photo-bright",
] as const;

export type SectionStyleAttrs = { style?: Record<string, string>; "data-sec"?: string };

function text(part: "title" | "body", style: SectionTextStyle | null | undefined, vars: Record<string, string>, flags: string[]) {
  if (!style) return;
  if (style.font && style.font in SECTION_FONTS) {
    vars[`--sec-${part}-font`] = SECTION_FONTS[style.font].family;
    flags.push(`${part}-font`);
  }
  if (style.color && HEX.test(style.color)) {
    vars[`--sec-${part}-color`] = style.color;
    flags.push(`${part}-color`);
  }
  if (style.size) {
    vars[`--sec-${part}-scale`] = String(Math.round(STEP ** style.size * 10000) / 10000);
    flags.push(`${part}-size`);
  }
  if (style.align) {
    vars[`--sec-${part}-align`] = style.align;
    flags.push(`${part}-align`);
  }
}

export function sectionStyleAttrs(style: SectionStyle | null | undefined): SectionStyleAttrs {
  if (!style) return {};
  const vars: Record<string, string> = {};
  const flags: string[] = [];
  text("title", style.title, vars, flags);
  text("body", style.body, vars, flags);
  const box = style.box;
  if (box) {
    if (box.bg === "none" || (box.bg && HEX.test(box.bg))) {
      vars["--sec-box-bg"] = box.bg === "none" ? "transparent" : tinted(box.bg, box.bg_alpha);
      flags.push("box-bg");
    }
    if (box.border === "none") {
      vars["--sec-box-border"] = "none";
      flags.push("box-border");
    } else if (box.border === "line") {
      const color = box.border_color && HEX.test(box.border_color) ? box.border_color : "var(--ez-color-site-line, #e7e7e2)";
      vars["--sec-box-border"] = `1px solid ${color}`;
      flags.push("box-border");
    }
    if (typeof box.radius === "number" && box.radius >= 0) {
      vars["--sec-box-radius"] = `${Math.min(48, Math.round(box.radius))}px`;
      flags.push("box-radius");
    }
    if (box.padding && PAD[box.padding]) {
      vars["--sec-box-pad"] = PAD[box.padding];
      flags.push("box-pad");
    }
    if (box.shadow && SHADOW[box.shadow]) {
      vars["--sec-box-shadow"] = SHADOW[box.shadow];
      flags.push("box-shadow");
    }
  }
  const photo = style.photo;
  if (photo) {
    const ratio = photo.ratio === "original" ? null : photo.ratio ? RATIO[photo.ratio] : photo.shape === "circle" ? RATIO["1:1"] : null;
    if (photo.ratio === "original") flags.push("photo-original");
    if (ratio) {
      vars["--sec-photo-ratio"] = ratio;
      flags.push("photo-ratio");
    }
    if (photo.shape && photo.shape in SHAPE) {
      vars["--sec-photo-radius"] = SHAPE[photo.shape];
      flags.push("photo-shape");
    }
    if (photo.brightness && photo.brightness in BRIGHT) {
      vars["--sec-photo-bright"] = BRIGHT[photo.brightness as keyof typeof BRIGHT];
      flags.push("photo-bright");
    }
  }
  for (const part of PARTS) if (style.hide?.includes(part)) flags.push(`hide-${part}`);
  return flags.length ? { style: vars, "data-sec": flags.join(" ") } : {};
}

export function sectionFontHref(styles: (SectionStyle | null | undefined)[]): string | null {
  const load = new Map<string, number[]>();
  for (const style of styles) {
    for (const part of [style?.title, style?.body]) {
      const font = part?.font;
      if (!font || !(font in SECTION_FONTS)) continue;
      for (const f of SECTION_FONTS[font].load) load.set(f.family, f.weights);
    }
  }
  if (!load.size) return null;
  const families = [...load].sort(([a], [b]) => a.localeCompare(b)).map(([family, weights]) => `family=${encodeURIComponent(family)}:wght@${weights.join(";")}`);
  return `https://fonts.googleapis.com/css2?${families.join("&")}&display=swap`;
}
