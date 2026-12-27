import { expect, test } from "vitest";
import { templates } from "../src/templates";
import { applyTemplate } from "../src/theme/tokens";

const color = { surface: "#FBF0EA", surface_alt: "#FAEADF", primary: "#9D6038" };

test("밝은 화면은 팔레트가 있어도 바탕 흰색 · 면 회색, 글자와 메인 컬러는 그대로", () => {
  const template = templates.class[1]!;
  for (const design of [{ color }, { color, palette: { color: "05-C06", harmony: "tonal" as const } }]) {
    const out = applyTemplate(design, template).color;
    expect(out?.surface).toBe("#ffffff");
    expect(out?.surface_alt).toBe("#f5f5f5");
    expect(out?.primary).toBe(color.primary);
  }
  const dark = { surface: "#14161a", surface_alt: "#1c1f24", text: "#f2f2f2", primary: "#9D6038" };
  expect(applyTemplate({ color: dark, palette: { color: "05-C06", harmony: "tonal" } }, template).color?.surface).toBe(dark.surface);
});
