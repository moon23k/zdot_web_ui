import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import products from "../../__stories__/fixtures/products.json";
import { Section } from "../../__stories__/helpers";
import { Icon, IconButton, ProductCard, SearchDrop, SearchOverlay, SearchPanel } from "../../index";

const categories = [
  { label: "그릇", href: "/products?category=c1" },
  { label: "컵", href: "/products?category=c2" },
  { label: "패브릭", href: "/products?category=c3" },
];

const query = products[0].name.slice(0, 2);

const find = async (text: string) => products.filter((p) => p.name.includes(text)).slice(0, 4);

const popular = products.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} tone={i} />);

const shared = { action: "/products", categories, popular };

const meta: Meta<typeof SearchPanel> = {
  title: "Blocks/SearchPanel",
  component: SearchPanel,
  parameters: { layout: "padded" },
};
export default meta;

export const Open: StoryObj = { render: () => <SearchPanel {...shared} /> };

export const Typing: StoryObj = { render: () => <SearchPanel {...shared} query={query} products={products.slice(0, 4)} /> };

export const Narrow: StoryObj = {
  render: () => (
    <div style={{ maxWidth: 480 }}>
      <Section title="열림">
        <SearchPanel {...shared} narrow />
      </Section>
      <Section title="입력 중">
        <SearchPanel {...shared} narrow query={query} products={products.slice(0, 4)} />
      </Section>
    </div>
  ),
};

function OverlayExample({ defaultQuery }: { defaultQuery?: string }) {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  return (
    <div style={{ minHeight: 720 }}>
      <div ref={setBox} />
      {box && (
        <SearchOverlay
          {...shared}
          find={find}
          defaultOpen
          defaultQuery={defaultQuery}
          container={box}
          trigger={
            <IconButton aria-label="검색" tone="fg">
              <Icon name="search" size="lg" />
            </IconButton>
          }
        />
      )}
    </div>
  );
}

export const Overlay: StoryObj = { render: () => <OverlayExample /> };

export const OverlayTyping: StoryObj = { render: () => <OverlayExample defaultQuery={query} /> };

export const Drop: StoryObj = {
  render: () => (
    <div style={{ maxWidth: 480, minHeight: 560 }}>
      <SearchDrop {...shared} find={find} defaultOpen />
    </div>
  ),
};
