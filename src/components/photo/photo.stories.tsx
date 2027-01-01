import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Row, Section } from "../../__stories__/helpers";
import { Icon } from "../icon";
import { Photo } from "./photo";
import { PhotoAction, PhotoBadge, PhotoCaption, PhotoCount, PhotoPlay, PhotoSource, PhotoThumb } from "./photo-pieces";

const sample =
  "data:image/svg+xml;utf8," +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320"><rect width="320" height="320" fill="#e5e5e5"/></svg>');

const meta = {
  title: "Components/Photo",
  component: Photo,
  args: { src: sample, alt: "상품 사진" },
} satisfies Meta<typeof Photo>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <Section title="image · empty">
      <Row>
        <div style={{ width: 160 }}>
          <Photo src={sample} alt="상품 사진" />
        </div>
        <div style={{ width: 160 }}>
          <Photo src={null} alt="사진 없음" />
        </div>
      </Row>
    </Section>
  ),
};

export const Tiles: StoryObj<typeof meta> = {
  render: () => (
    <Section title="tone · strong">
      <Row>
        {[0, 1, 2, 3, 4].map((tone) => (
          <div key={tone} style={{ width: 120 }}>
            <Photo src={null} alt="사진 없음" tone={tone} />
          </div>
        ))}
      </Row>
      <Row>
        {[0, 1, 2, 3].map((tone) => (
          <div key={tone} style={{ width: 120 }}>
            <Photo src={null} alt="사진 없음" tone={tone} strong />
          </div>
        ))}
      </Row>
    </Section>
  ),
};

const close = (
  <PhotoAction aria-label="사진 삭제">
    <Icon name="x" size="sm" />
  </PhotoAction>
);

export const Places: StoryObj<typeof meta> = {
  render: () => (
    <Section title="places · pieces">
      <Row>
        <div style={{ width: 240 }}>
          <Photo
            src={sample}
            alt="상품 사진"
            topStart={<PhotoBadge>대표</PhotoBadge>}
            topEnd={close}
            center={<PhotoPlay duration="0:12" />}
            bottomStart={<PhotoSource name="온기상점" />}
            bottomEnd={<PhotoCount at={1} total={5} />}
          />
        </div>
        <div style={{ width: 240 }}>
          <Photo
            src={sample}
            alt="후기 사진"
            topEnd={<PhotoCount more={4} />}
            bottomEnd={<PhotoThumb src={sample} alt="구매 상품" />}
            bottomBar={<PhotoCaption>아침마다 손이 가는 머그컵</PhotoCaption>}
          />
        </div>
        <div style={{ width: 80 }}>
          <Photo src={sample} alt="첨부 사진" topEnd={close} bottomStart={<PhotoBadge>대표</PhotoBadge>} />
        </div>
      </Row>
    </Section>
  ),
};

export const Badges: StoryObj<typeof meta> = {
  render: () => (
    <Section title="badge tone · dim">
      <Row>
        {(["surface", "raised", "muted", "primary", "tint", "line", "glass"] as const).map((tone, i) => (
          <div key={tone} style={{ width: 160 }}>
            <Photo src={sample} alt={tone} dim={i < 3} topStart={<PhotoBadge tone={tone} pill={i > 3}>{tone}</PhotoBadge>} />
          </div>
        ))}
      </Row>
    </Section>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
