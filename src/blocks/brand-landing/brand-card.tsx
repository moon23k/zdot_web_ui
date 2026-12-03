import { SYSTEM_COLOR } from "../../theme/system";
import type { Design } from "../../types";

export const BRAND_CARD_SIZE = { width: 1200, height: 630 } as const;

const HEX = /^#[0-9a-f]{6}$/i;

const CARD = { logoWidth: 720, logoHeight: 300, gap: 28, name: 44, wordmark: 104, tagline: 34, band: 16, faint: 0.72 } as const;

function colour(value: string | undefined, fallback: string): string {
  return value && HEX.test(value) ? value : fallback;
}

export function BrandCard({ name, tagline, logo, design, font }: { name: string; tagline?: string | null; logo?: string | null; design?: Design | null; font?: string }) {
  const color = design?.color ?? {};
  const line = tagline?.replace(/\s+/g, " ").trim() || null;
  return (
    <div
      data-slot="brand-card"
      style={{
        ...BRAND_CARD_SIZE,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        background: colour(color.surface, SYSTEM_COLOR.surface),
        color: colour(color.text, SYSTEM_COLOR.text),
        fontFamily: font,
      }}
    >
      {logo ? <img src={logo} alt="" style={{ maxWidth: CARD.logoWidth, maxHeight: CARD.logoHeight, objectFit: "contain" }} /> : null}
      <div style={{ display: "flex", marginTop: logo ? CARD.gap : 0, fontSize: logo ? CARD.name : CARD.wordmark, letterSpacing: logo ? "0.2em" : "-0.02em" }}>{logo ? name.toUpperCase() : name}</div>
      {line ? <div style={{ display: "flex", marginTop: CARD.gap, fontSize: CARD.tagline, opacity: CARD.faint }}>{line}</div> : null}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: CARD.band, background: colour(color.primary, SYSTEM_COLOR.primary) }} />
    </div>
  );
}
