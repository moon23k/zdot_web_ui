import NextLink from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { Icon } from "../../components/icon";
import { PageTitle } from "../../components/page-title";
import { cn } from "../../utils/cn";
import { kstDotDate } from "../../utils/format";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";

type Look = { root: string; title?: string; groups?: string; halves?: { groups: string; pinned: string; rest: string }; rules?: boolean; row?: string; date?: string };

const LAYOUT = {
  center: { root: "ez:md:mx-auto ez:md:max-w-160", title: "ez:text-center" },
  wide: { root: "ez:md:mx-auto ez:md:max-w-192" },
  start: { root: "ez:md:max-w-144", rules: false },
  aside: { root: "ez:md:grid-cols-[13.75rem_minmax(0,40rem)]", title: "ez:md:pt-3" },
  ledger: {
    root: "",
    groups: "ez:md:border-0 ez:md:border-t ez:md:border-solid ez:md:border-site-line",
    row: "ez:md:grid-cols-[8rem_minmax(0,1fr)]",
    date: "ez:md:order-first",
  },
  split: {
    root: "",
    halves: { groups: "ez:md:grid ez:md:grid-cols-2", pinned: "ez:md:pr-12", rest: "ez:md:border-t-0 ez:md:border-l ez:md:pl-12" },
  },
} satisfies Record<string, Look>;

export type NoticeLayout = keyof typeof LAYOUT;

export type NoticeLink = { title: string; href: string; date: string };

export type NoticeRow = NoticeLink & { pinned?: boolean };

const list = "ez:m-0 ez:list-none ez:p-0";

const split = "ez:border-0 ez:border-t ez:border-solid ez:border-muted";

const rule = "ez:not-first:border-0 ez:not-first:border-t ez:not-first:border-solid ez:not-first:border-hairline";

function Row({ notice, lead, mark, look }: { notice: NoticeLink; lead?: ReactNode; mark?: ReactNode; look?: Look }) {
  return (
    <li className={look?.rules === false ? undefined : rule}>
      <NextLink
        href={notice.href}
        className={cn(
          "ez:group ez:grid ez:items-center ez:gap-x-4 ez:gap-y-1 ez:py-4 ez:text-fg ez:no-underline",
          lead ? "ez:grid-cols-[auto_minmax(0,1fr)] ez:md:grid-cols-[auto_minmax(0,1fr)_auto]" : "ez:md:grid-cols-[minmax(0,1fr)_auto]",
          look?.row,
          focusRing,
        )}
      >
        {lead}
        <span className="ez:flex ez:min-w-0 ez:items-center ez:gap-2 ez:text-site-body">
          <span data-script={scriptOf(notice.title)} className="ez:min-w-0 ez:underline-offset-4 ez:group-hover:underline">
            {notice.title}
          </span>
          {mark}
        </span>
        <time dateTime={notice.date} className={cn("ez:text-site-small ez:text-muted", lead && "ez:max-md:col-start-2", look?.date)}>
          {kstDotDate(notice.date)}
        </time>
      </NextLink>
    </li>
  );
}

export function NoticeList({ notices, title = "공지사항", layout = "center" }: { notices: NoticeRow[]; title?: string; layout?: NoticeLayout }) {
  const look: Look = LAYOUT[layout];
  const pinned = notices.filter((n) => n.pinned);
  const rest = notices.filter((n) => !n.pinned);
  const halves = pinned.length > 0 && rest.length > 0 ? look.halves : undefined;
  return (
    <section data-slot="notice-list" data-layout={layout} className={cn("ez:grid ez:w-full ez:gap-8 ez:text-fg", look.root)}>
      <PageTitle className={look.title}>{title}</PageTitle>
      <div className={cn(look.groups, halves?.groups)}>
        {pinned.length > 0 && (
          <ul aria-label="고정" className={cn(list, halves?.pinned)}>
            {pinned.map((n) => (
              <Row key={n.href} notice={n} look={look} mark={<Icon name="tack" size="sm" />} />
            ))}
          </ul>
        )}
        {rest.length > 0 && (
          <ul className={cn(list, pinned.length > 0 && split, halves?.rest)}>
            {rest.map((n) => (
              <Row key={n.href} notice={n} look={look} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

const DETAIL: Partial<Record<NoticeLayout, string>> = { center: LAYOUT.center.root, wide: LAYOUT.wide.root };

export function NoticeDetail({
  title,
  date,
  body,
  prev,
  next,
  listHref = "/notices",
  layout = "center",
}: {
  title: string;
  date: string;
  body: string;
  prev?: NoticeLink | null;
  next?: NoticeLink | null;
  listHref?: string;
  layout?: NoticeLayout;
}) {
  return (
    <article data-slot="notice-detail" data-layout={layout} className={cn("ez:grid ez:w-full ez:gap-8 ez:text-fg", DETAIL[layout] ?? "ez:md:max-w-160")}>
      <Breadcrumbs items={[{ label: "홈", href: "/" }, { label: "공지사항", href: listHref }, { label: title, href: "#" }]} />
      <header className={cn("ez:grid ez:gap-2", layout === "center" && "ez:text-center")}>
        <PageTitle>{title}</PageTitle>
        <time dateTime={date} className="ez:text-site-small ez:text-muted">
          {kstDotDate(date)}
        </time>
      </header>
      <div className="ez:grid ez:gap-4 ez:text-site-body ez:leading-relaxed ez:break-keep">
        {body.split(/\n{2,}/).map((text, i) => (
          <p key={i} data-script={scriptOf(text)} className="ez:m-0 ez:whitespace-pre-line">
            {text}
          </p>
        ))}
      </div>
      {(prev || next) && (
        <ul className={cn(list, "ez:border-0 ez:border-y ez:border-solid ez:border-site-line")}>
          {prev && <Row notice={prev} lead={<Icon name="left" size="sm" label="이전 글" />} />}
          {next && <Row notice={next} lead={<Icon name="right" size="sm" label="다음 글" />} />}
        </ul>
      )}
    </article>
  );
}
