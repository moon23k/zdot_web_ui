import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Photo, PhotoCard, PhotoCardBlank } from "../../index";

const meta: Meta<typeof PhotoCard> = {
  title: "Blocks/PhotoCard",
  component: PhotoCard,
  parameters: { layout: "padded" },
};
export default meta;

const photo = (tone: number) => <Photo src={null} alt="" tone={tone} className="ez:aspect-4/3" />;

function DefaultExample() {
  return (
    <div className="ez:grid ez:gap-6 ez:md:grid-cols-3">
      <PhotoCard title="연남동 주택 리모델링" meta="서울 마포구" href="/cases/1" photo={photo(0)} />
      <PhotoCard title="성수동 카페" meta="서울 성동구" href="/cases/2" photo={photo(1)} metaLines={2} row={{ label: "범위", value: "설계 · 시공" }} />
      <PhotoCard title="한남동 사무실" meta="서울 용산구" href="/cases/3" photo={photo(2)} hover="underline" inset />
    </div>
  );
}

function BlankExample() {
  return (
    <div className="ez:grid ez:gap-6 ez:md:grid-cols-3">
      <PhotoCardBlank photo={photo(0)} />
      <PhotoCardBlank photo={photo(1)} />
      <PhotoCardBlank photo={photo(2)} inset />
    </div>
  );
}

export const Default: StoryObj = { render: () => <DefaultExample /> };
export const Blank: StoryObj = { render: () => <BlankExample /> };
