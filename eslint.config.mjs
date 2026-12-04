import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const ROUND = "(^|[\\s:])rounded-full(\\s|$)";
const WIDE = "(^|[\\s:])px-(1\\.5|[2-9]|[1-9][0-9]|\\[)";
const PILL = "알약 모양 금지: 단추는 rounded-button, 칩 · 상태 표시는 rounded-chip";

const BUTTONS = "^(Button|ButtonLink|BlankButton)$";
const BUTTON_SHAPE = "(^|[\\s:])(h-|min-h-|rounded-|font-|border)";
const SHAPE = "Button className 으로 높이 · 모서리 · 굵기 · 선을 덮어쓰지 않는다: size · variant 를 쓴다";

const FACE = "(^|[\\s:])bg-primary(\\s|$)";
const ON_FACE = "(^|[\\s:])text-on-primary(\\s|$)";
const PRESS = "(^|[\\s:])fx-press(\\s|$)";
const ONLY_BUTTON = "주황 채움 면 · fx-press 는 Button 부품 안에서만: Button · ButtonLink 를 쓴다";

const TINT = "(^|[\\s:])bg-(point-soft|select|primary-tint|primary\\/\\d+)(\\s|$)|var\\(--ezd-(primary-tint|point-soft|select)";
const TINT_MSG = "연한 주황 면 금지: 고른 칸은 흰 면 + 주황 선 + 주황 글자 (허용: 달력 기간 안쪽)";

const GRADIENT = "(^|[\\s:])(bg-linear-|bg-radial-|bg-conic-|bg-clip-text|fx-fade)|gradient\\(";
const SCRIM = "(^|\\s)ez:absolute(\\s|$)";
const GRADIENT_MSG = "그라데이션 금지: 사진 위 덮개(absolute)만 허용";

const HEADING_WEIGHT = "제목 · 이름은 400: 500 은 단추 · 고른 상태 · 합계만";

const literal = (pattern, message, extra = "") => [
  { selector: `Literal[value=/${pattern}/]${extra}`, message },
  { selector: `TemplateElement[value.raw=/${pattern}/]${extra.replaceAll("[value=", "[value.raw=")}`, message },
];

const pill = [
  ...literal(ROUND, PILL, `[value=/${WIDE}/]`),
  { selector: `JSXOpeningElement[name.name=/${BUTTONS}/] > JSXAttribute[name.name="className"] Literal[value=/${ROUND}/]`, message: PILL },
];

const button = [
  { selector: `JSXOpeningElement[name.name=/${BUTTONS}/] > JSXAttribute[name.name="className"] Literal[value=/${BUTTON_SHAPE}/]`, message: SHAPE },
  { selector: `JSXOpeningElement[name.name=/${BUTTONS}/] > JSXAttribute[name.name="className"] TemplateElement[value.raw=/${BUTTON_SHAPE}/]`, message: SHAPE },
  ...literal(FACE, ONLY_BUTTON, `[value=/${ON_FACE}/]`),
  ...literal(PRESS, ONLY_BUTTON),
  { selector: `CallExpression[callee.name="buttonVariants"]`, message: ONLY_BUTTON },
];

const tint = literal(TINT, TINT_MSG);

const gradient = [
  { selector: `Literal[value=/${GRADIENT}/]:not([value=/${SCRIM}/])`, message: GRADIENT_MSG },
  { selector: `TemplateElement[value.raw=/${GRADIENT}/]:not([value.raw=/${SCRIM}/])`, message: GRADIENT_MSG },
];

const MEDIUM = "(^|[\\s:])font-medium(\\s|$)";
const PRICE_WEIGHT = "가격은 400: 합계는 totalWeight 를 쓴다";

const weight = [
  { selector: `JSXOpeningElement[name.name=/^h[1-6]$/] > JSXAttribute[name.name="className"] Literal[value=/${MEDIUM}/]`, message: HEADING_WEIGHT },
  { selector: `JSXElement:has(> JSXElement[openingElement.name.name="Won"]) > JSXOpeningElement > JSXAttribute[name.name="className"] Literal[value=/${MEDIUM}/]`, message: PRICE_WEIGHT },
];

const LANDING = ["src/sections/{care,office,place,portfolio,landing}/**"];

const rules = (...groups) => ({ "no-restricted-syntax": ["error", ...groups.flat()] });

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: { "@next/next/no-html-link-for-pages": "off" } },
  { files: ["src/**/*.{ts,tsx}"], rules: rules(pill, button, tint, gradient, weight) },
  { files: ["src/components/calendar/calendar.tsx", "src/theme/**"], rules: rules(pill, button, gradient, weight) },
  { files: ["src/components/button/**", "src/sections/kit/blank.tsx", "src/blocks/form-parts/form-parts.tsx", "src/blocks/oauth-buttons/oauth-buttons.tsx"], rules: rules(pill, tint, gradient, weight) },
  { files: LANDING, rules: rules(pill) },
  { files: ["src/**/*.stories.tsx"], rules: rules(pill) },
  { files: ["src/blocks/site-header/site-logo.tsx", "src/blocks/brand-landing/brand-card.tsx"], rules: { "@next/next/no-img-element": "off" } },
  globalIgnores(["dist/**", ".dist-next/**", ".dist-old/**", ".next/**", "storybook-static/**"]),
]);
