import { Won } from "../../components/price";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";
import { Pic } from "../kit";
import { card } from "../place/d-parts";
import { nightHair } from "../place/e";
import type { MenuGroup, MenuItem } from "../template/data";

export const MENU_PHOTOS = 4;

export function menuSplit(groups: MenuGroup[], max: number = MENU_PHOTOS): { pictured: MenuItem[]; listed: MenuGroup[] } {
  const pictured = groups.flatMap((g) => g.items).filter((i) => i.image).slice(0, max);
  const shown = new Set(pictured.map((i) => i.id));
  const listed = groups.map((g) => ({ ...g, items: g.items.filter((i) => !shown.has(i.id)) })).filter((g) => g.items.length);
  return { pictured, listed };
}

export type MenuPhotoLook = {
  list: string;
  ratio: number;
  frame?: string;
  photo?: string;
  row: string;
  name: string;
  price: string;
  rows?: boolean;
};

export const auroraMenuLook: MenuPhotoLook = {
  list: "ez:grid-cols-2 ez:gap-x-4 ez:gap-y-8 ez:md:gap-x-6 ez:lg:grid-cols-4 ez:lg:gap-y-10",
  ratio: 1,
  photo: card,
  row: "ez:gap-x-3 ez:px-1.5 ez:pt-4 ez:text-site-item ez:font-normal",
  name: "",
  price: "",
};

export const nightMenuLook: MenuPhotoLook = {
  list: "ez:grid-cols-2 ez:gap-x-gutter ez:gap-y-12 ez:lg:grid-cols-4",
  ratio: 1,
  frame: cn(nightHair, "ez:overflow-hidden ez:rounded-lg ez:border ez:bg-surface-alt"),
  row: "ez:gap-x-3 ez:px-0.5 ez:pt-4",
  name: "ez:text-site-item ez:text-fg",
  price: "ez:text-site-body ez:text-fg",
};

export const menuRow =
  "ez:max-md:flex ez:max-md:flex-row-reverse ez:max-md:items-center ez:max-md:gap-3 ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:max-md:py-3";

export const menuThumb = "ez:max-md:size-18 ez:max-md:shrink-0 ez:max-md:overflow-hidden ez:max-md:rounded-[min(var(--ezd-radius-lg),16px)] ez:max-md:*:h-full ez:max-md:**:data-[slot=photo]:rounded-none";

export const menuRowText = "ez:max-md:flex ez:max-md:min-w-0 ez:max-md:flex-1 ez:max-md:items-center ez:max-md:justify-between ez:max-md:gap-3 ez:max-md:p-0 ez:max-md:text-site-body";

export function MenuPhotos({ items, look }: { items: MenuItem[]; look: MenuPhotoLook }) {
  if (!items.length) return null;
  return (
    <ul data-slot="menu-photos" className={cn("ez:m-0 ez:grid ez:list-none ez:p-0", look.list)}>
      {items.map((item, i) => {
        const pic = <Pic src={item.image} ratio={look.ratio} tone={i} className={look.photo} />;
        return (
          <li key={item.id} className={cn("ez:grid ez:min-w-0 ez:content-start", look.rows && menuRow)}>
            {look.frame || look.rows ? <div className={cn(look.frame, look.rows && menuThumb)}>{pic}</div> : pic}
            <div className={cn("ez:grid ez:gap-y-site-text ez:md:flex ez:md:items-baseline ez:md:justify-between", look.row, look.rows && menuRowText)}>
              <span data-script={scriptOf(item.name)} className={cn("ez:name-2 ez:min-w-0", look.rows && "ez:max-md:min-h-0", look.name)}>
                {item.name}
              </span>
              {item.price && (
                <span className={cn("ez:shrink-0", look.price)}>
                  <Won value={item.price} />
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
