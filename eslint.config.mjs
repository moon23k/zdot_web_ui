import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const ROUND = "(^|[\\s:])rounded-full(\\s|$)";
const WIDE = "(^|[\\s:])px-(1\\.5|[2-9]|[1-9][0-9]|\\[)";
const PILL = "알약 모양 금지: 단추는 rounded-button, 칩 · 상태 표시는 rounded-chip";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: { "@next/next/no-html-link-for-pages": "off" } },
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: `Literal[value=/${ROUND}/][value=/${WIDE}/]`, message: PILL },
        { selector: `TemplateElement[value.raw=/${ROUND}/][value.raw=/${WIDE}/]`, message: PILL },
        { selector: `JSXOpeningElement[name.name=/^(Button|ButtonLink|BlankButton)$/] > JSXAttribute[name.name="className"] Literal[value=/${ROUND}/]`, message: PILL },
      ],
    },
  },
  { files: ["src/blocks/site-header/site-logo.tsx", "src/blocks/brand-landing/brand-card.tsx"], rules: { "@next/next/no-img-element": "off" } },
  globalIgnores(["dist/**", ".dist-next/**", ".dist-old/**", ".next/**", "storybook-static/**"]),
]);
