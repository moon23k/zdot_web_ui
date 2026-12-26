import { readdirSync } from "node:fs";
import { expect, test } from "vitest";
import layers from "../src/layers.json";

const BUSINESS = ["product-overview", "product-list", "cart", "checkout", "order", "review", "store-navigation", "promo", "booking-quote-inquiry", "shared"];
const GROUPS = {
  components: ["action", "input", "selection", "navigation", "containment", "feedback", "display"],
  blocks: BUSINESS,
  sections: BUSINESS,
};
const LAYERS = ["components", "blocks", "sections"] as const;

const foldersOf = (layer: string) =>
  readdirSync(`src/${layer}`, { withFileTypes: true })
    .filter((e) => e.isDirectory() && readdirSync(`src/${layer}/${e.name}`).length > 0)
    .map((e) => e.name);

test("components · blocks 폴더는 모두 layers.json에 등록", () => {
  const missing = LAYERS.filter((layer) => layer !== "sections").flatMap((layer) =>
    foldersOf(layer).filter((name) => !Object.hasOwn(layers[layer], name)).map((name) => `${layer}/${name}`),
  );
  expect(missing).toEqual([]);
});

test("layers.json 항목은 실제 폴더와 허용된 묶음만", () => {
  const wrong = LAYERS.flatMap((layer) => {
    const folders = foldersOf(layer);
    return Object.entries(layers[layer])
      .filter(([name, group]) => !folders.includes(name) || !GROUPS[layer].includes(group))
      .map(([name, group]) => `${layer}/${name} ${group}`);
  });
  expect(wrong).toEqual([]);
});
