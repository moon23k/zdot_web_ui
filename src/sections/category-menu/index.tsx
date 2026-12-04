import type { SectionProps } from "../../renderer/registry";
import type { Category } from "../../types";
import { CatalogTabs } from "../../blocks/catalog-nav";
import { Bar } from "../kit";

export function CategoryChips({ categories, current }: { categories: Category[]; current?: string | null }) {
  if (!categories.length) return null;
  return (
    <div data-slot="category-menu">
      <CatalogTabs items={[{ label: "전체", href: "/products", on: !current }, ...categories.map((c) => ({ label: c.name, href: `/products?category=${c.id}`, on: current === c.id }))]} />
    </div>
  );
}

export function CategoryMenu({ context }: SectionProps<"category_menu">) {
  if (context.categories.length) {
    return (
      <div className="ez:lg:hidden">
        <CategoryChips categories={context.categories} />
      </div>
    );
  }
  return (
    <div data-slot="category-menu" data-variant="header" data-blank="" aria-hidden="true" className="ez:flex ez:justify-center ez:gap-11 ez:text-site-lead ez:lg:hidden">
      {[0, 1, 2, 3].map((i) => (
        <Bar key={i} size="short" />
      ))}
    </div>
  );
}
