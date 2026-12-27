import type { ComponentType } from "react";
import type { TemplateDesign } from "../templates/types";
import type { Section } from "../types";
import { SHOP_DESIGNS } from "../sections/shop";
import { STAY_DESIGNS } from "../sections/stay";
import { CLASS_DESIGNS } from "../sections/class";
import { QUOTE_DESIGNS } from "../sections/quote";
import { landingDesign } from "../sections/landing";
import { bySkin } from "../templates/skin";
import { sectionKinds, type SectionKind, type SectionProps, type SiteContext } from "./registry";
import { sectionFontHref, sectionStyleAttrs } from "./section-style";

const isKind = (kind: string): kind is SectionKind => (sectionKinds as string[]).includes(kind);

const LEAD = new Set(["hero", "intro"]);

type Placed = Section & { variant?: string; grid?: TemplateDesign["home"][number]["grid"] };

function place(sections: Section[], template: TemplateDesign, arranged = false): Placed[] {
  const slots = new Map(template.home.map((slot) => [slot.kind, slot]));
  if (arranged) {
    const lead = LEAD.has(template.home[0]?.kind ?? "") ? template.home[0].kind : null;
    const ordered = lead ? [...sections.filter((s) => s.kind === lead), ...sections.filter((s) => s.kind !== lead)] : sections;
    return ordered.flatMap((s) => {
      const slot = slots.get(s.kind);
      return slot ? [{ ...s, variant: slot.variant, grid: slot.grid }] : [];
    });
  }
  const byKind = new Map(sections.map((s) => [s.kind, s]));
  return template.home.map((slot) => ({ ...(byKind.get(slot.kind) ?? { kind: slot.kind, data: {} }), variant: slot.variant, grid: slot.grid }));
}

function joined(placed: Placed[], join: readonly string[] | undefined, into = "hero"): Placed[] {
  if (!join?.length) return placed;
  const out: Placed[] = [];
  for (const section of placed) {
    const prev = out[out.length - 1];
    if (prev?.kind === into && join.includes(section.kind)) {
      out[out.length - 1] = { ...prev, data: { ...prev.data, [section.kind]: section.data ?? {} } };
      continue;
    }
    out.push(section);
  }
  return out;
}

function titled(placed: Placed[]): boolean {
  return placed.some((s) => {
    const title = s.kind === "hero" ? (s.data as { title?: unknown } | undefined)?.title : null;
    return typeof title === "string" && title.trim() !== "";
  });
}

export function SiteRenderer({ page, context, template }: { page: { sections: Section[]; arranged?: boolean }; context: SiteContext; template: TemplateDesign }) {
  const placed = place(page.sections, template, page.arranged);
  const ctx = { ...context, main: template.main };
  const quote = template.main === "quote" ? bySkin(QUOTE_DESIGNS, template.skin) : undefined;
  const venue = landingDesign(template.main, template.skin);
  const skin = (venue ?? quote ?? (template.main === "stay" ? bySkin(STAY_DESIGNS, template.skin) : template.main === "class" ? bySkin(CLASS_DESIGNS, template.skin) : bySkin(SHOP_DESIGNS, template.skin)))?.sections;
  const drawn = quote ? joined(placed, quote.join) : joined(placed, venue?.join, venue?.into);
  const fonts = sectionFontHref(drawn.map((s) => s.style));
  return (
    <>
      {fonts && <link rel="stylesheet" href={fonts} precedence="default" />}
      {context.storeName && !titled(placed) && <h1 className="ez:sr-only">{context.storeName}</h1>}
      <div data-slot="site-renderer" data-template={template.id} className="ez:grid ez:grid-cols-1 ez:gap-section ez:text-site-body">
        {drawn.map((section, i) => {
          if (!isKind(section.kind)) return null;
          const Component = skin?.[section.kind] as ComponentType<SectionProps> | undefined;
          if (!Component) return null;
          return (
            <div key={`${section.kind}-${i}`} data-section={section.kind} data-index={i} className="ez:contents" {...sectionStyleAttrs(section.style)}>
              <Component data={section.data ?? {}} context={ctx} variant={section.variant} grid={section.grid} />
            </div>
          );
        })}
      </div>
    </>
  );
}
