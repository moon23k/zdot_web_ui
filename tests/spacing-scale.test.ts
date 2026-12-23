import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import allow from "./spacing-allow.json";

const ROOT = resolve("src");
const DIRS = ["sections", "blocks", "details", "components"];
const SCALE = new Set(["0", "px", "1", "2", "3", "4", "5", "6", "8", "10", "12", "16", "20", "24", "section", "auto", "gutter", "row", "row-lg"]);
const CLASS = /ez:(?:[\w\-[\]=>+:()&*.@]+:)?-?(?:mt|mb|my|pt|pb|py|gap-y|gap(?!-x)|space-y)-(\[[^\]\s]+\]|site-[a-z]+|[\w.]+)/g;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.tsx?$/.test(name) && !/\.stories\./.test(name) ? [path] : [];
  });
}

function offScale(source: string): string[] {
  return [...source.matchAll(CLASS)]
    .map((m) => m[1])
    .filter((v) => !(SCALE.has(v) || v.startsWith("site-") || (v.startsWith("[") && /var\(|env\(/.test(v))));
}

const found = Object.fromEntries(
  DIRS.flatMap((d) => files(join(ROOT, d)))
    .map((path) => [relative(ROOT, path), offScale(readFileSync(path, "utf8")).length] as const)
    .filter(([, n]) => n > 0),
);

describe("vertical spacing scale", () => {
  it("keeps sections and blocks on the spacing scale and role tokens", () => {
    expect(found).toEqual(allow);
  });
});
