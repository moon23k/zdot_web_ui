import type { ComponentType, ReactNode } from "react";
import type { CatalogLink } from "../../blocks/catalog-view";
import type { NavCategory } from "../../blocks/site-header/header-nav";
import type { MenuItem } from "../../blocks/site-header/header-pin";
import type { SectionKind, SectionProps } from "../../renderer/registry";
import type { ProductSummary } from "../../types";
import type { FooterLink } from "../../utils/legal";
import type { Shelf } from "./shelf";

export type ShopNavItem = MenuItem;

export type ShopHeaderProps = {
  name: string;
  logoUrl?: string | null;
  cartCount?: number;
  signedIn?: boolean;
  menu?: ReactNode;
  search?: ShopSearch | null;
  categories: NavCategory[];
  nav: { all: ShopNavItem; fresh: ShopNavItem; best: ShopNavItem; categories: ShopNavItem[] };
  links: { search: string; account: ShopNavItem; likes: string; cart: string };
};

export type { FooterLink };

export type ShopFooterProps = {
  storeName: string;
  phone: string | null;
  hours: string | null;
  legal: ReactNode;
  shop: FooterLink[];
  guide: FooterLink[];
  account: FooterLink[];
  terms: FooterLink[];
  instagram?: string | null;
};

export type CatalogTab = CatalogLink & { count?: number | null };

export type CatalogPromo = { title: string; image?: string | null; href: string };

export type CatalogConditions = { items: CatalogLink[]; resetHref: string };

export type ShopSearch = { categories: CatalogLink[]; popular: ProductSummary[]; find: (query: string) => Promise<ProductSummary[]> };

export type ShopListProps = {
  title: string;
  count?: number | null;
  crumbs: CatalogLink[];
  tabs: CatalogTab[];
  sorts: CatalogLink[];
  conditions?: CatalogConditions | null;
  products: ProductSummary[];
  more?: string | null;
  search?: ReactNode;
  promo?: CatalogPromo | null;
  emptyHref?: string;
  shelf?: Shelf;
};

export type ShopSections = { [K in SectionKind]?: ComponentType<SectionProps<K>> };

export type ShopDesign = {
  Header: ComponentType<ShopHeaderProps>;
  Footer: ComponentType<ShopFooterProps>;
  List: ComponentType<ShopListProps>;
  sections: ShopSections;
};
