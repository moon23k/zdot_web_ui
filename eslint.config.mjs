import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const ROUND = "(^|[\\s:])rounded-full(\\s|$)";
const WIDE = "(^|[\\s:])px-(1\\.5|[2-9]|[1-9][0-9]|\\[)";
const PILL = "알약 모양 금지: 단추는 rounded-button, 칩 · 상태 표시는 rounded-chip";
const COLOR = "#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?\\b|(rgba?|hsla?|oklch)\\(";
const HEAVY = "ez:([^\\s]+:)?font-(semibold|bold|extrabold|black|thin)";
const OFF = "disabled:opacity-(?!100)";
const both = (pattern, message) => [
  { selector: `Literal[value=/${pattern}/]`, message },
  { selector: `TemplateElement[value.raw=/${pattern}/]`, message },
];

const SHAPE_RULES = [
  { selector: `Literal[value=/${ROUND}/][value=/${WIDE}/]`, message: PILL },
  { selector: `TemplateElement[value.raw=/${ROUND}/][value.raw=/${WIDE}/]`, message: PILL },
  { selector: `JSXOpeningElement[name.name=/^(Button|ButtonLink|BlankButton)$/] > JSXAttribute[name.name="className"] Literal[value=/${ROUND}/]`, message: PILL },
  ...both(HEAVY, "굵기는 400 · 500만"),
  { selector: "JSXOpeningElement[name.name=/^h[1-6]$/] Literal[value=/font-medium/]", message: "제목 굵기는 400, 500은 단추 · 고른 상태 · 합계만" },
  ...both(OFF, "비활성은 투명도 대신 bg-off · text-off-ink"),
  { selector: 'LogicalExpression[left.name="disabled"] Literal[value=/opacity-/]', message: "비활성은 투명도 대신 bg-off · text-off-ink" },
];
const PRIMARY_RULE = { selector: "Literal[value=/ez:bg-primary(\\s|$)/][value=/ez:text-on-primary(\\s|$)/]", message: "주 단추는 Button · ButtonLink · buttonVariants로" };
const COLOR_RULES = both(COLOR, "색은 토큰으로");
const below = (upper) => ({
  "no-restricted-imports": ["error", { patterns: [{ regex: `^(\\.{1,2}/)+(${upper.join("|")})(/|$)`, message: "가져오기는 같은 층이나 아래층만(components → blocks → sections → details · renderer · templates)" }] }],
});

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: { "@next/next/no-html-link-for-pages": "off" } },
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": ["error", ...SHAPE_RULES, PRIMARY_RULE],
    },
  },
  {
    files: ["src/{blocks,components,details,sections}/**/*.tsx"],
    ignores: ["**/*.stories.tsx", "src/blocks/oauth-buttons/**", "src/blocks/detail-doc/**", "src/blocks/store-popup/**", "src/sections/hero/**", "src/components/{button,contact-links}/**"],
    rules: { "no-restricted-syntax": ["error", ...SHAPE_RULES, PRIMARY_RULE, ...COLOR_RULES] },
  },
  {
    files: ["src/components/{button,contact-links}/*.tsx", "src/components/photo/photo-pieces.tsx"],
    ignores: ["**/*.stories.tsx"],
    rules: { "no-restricted-syntax": ["error", ...SHAPE_RULES, ...COLOR_RULES] },
  },
  { files: ["src/components/**/*.{ts,tsx}"], rules: below(["blocks", "sections", "details", "renderer", "templates"]) },
  { files: ["src/blocks/**/*.{ts,tsx}"], rules: below(["sections", "details", "renderer", "templates"]) },
  { files: ["src/blocks/site-header/site-logo.tsx", "src/blocks/brand-landing/brand-card.tsx"], rules: { "@next/next/no-img-element": "off" } },
  globalIgnores(["dist/**", ".dist-next/**", ".dist-old/**", ".next/**", "storybook-static/**"]),
]);
