import type { Design } from "../types";

type Color = NonNullable<Design["color"]>;

export const TILE_VARS = ["--ez-color-tile-1", "--ez-color-tile-2", "--ez-color-tile-3", "--ez-color-tile-4", "--ez-color-tile-5"] as const;

function tiles(plain?: string): Record<string, string> {
  return Object.fromEntries(TILE_VARS.map((name) => [name, plain ?? "revert-layer"]));
}

function foot(color: Required<Pick<Color, "primary" | "text" | "text_muted">>): Record<string, string> {
  return {
    "--ezd-foot": "transparent",
    "--ezd-foot-ink": color.text,
    "--ezd-foot-muted": color.text_muted,
    "--ezd-foot-faint": "var(--ez-color-site-faint)",
    "--ezd-foot-hover": color.primary,
    "--ezd-foot-line": "var(--ez-color-site-line)",
    "--ezd-foot-edge": "var(--ez-color-site-edge)",
    "--ezd-foot-rule": "var(--ez-color-site-line)",
  };
}

export function kitVars(color: Required<Pick<Color, "primary" | "surface" | "surface_alt" | "text" | "text_muted">> & Color, plain?: boolean): Record<string, string> {
  return {
    ...tiles(plain ? color.surface_alt : undefined),
    ...foot(color),
    "--ezd-mark": color.surface_alt,
    "--ezd-mark-ink": color.text,
  };
}
