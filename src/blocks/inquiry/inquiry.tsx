import Image from "next/image";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { Button } from "../../components/button";
import { EmptyState } from "../../components/empty-state";
import type { EmptyStateAction } from "../../components/empty-state/empty-state";
import { Photo } from "../../components/photo";
import { StateMark } from "../../components/state-mark";
import { cn } from "../../utils/cn";
import { lineList } from "../parts/line-item";
import { kstMonthDayTime } from "../../utils/format";

export type InquiryRow = {
  id: string;
  status: "open" | "answered" | "closed";
  needs_partner: boolean;
  preview: string;
  product_name?: string | null;
  order_number?: string | null;
  image_url?: string | null;
  last_message_at: string;
};

export type InquiryMessageView = {
  author: "customer" | "partner" | "ai";
  body: string;
  created_at: string;
  photos?: string[];
};

const STATUS: Record<InquiryRow["status"], string> = {
  open: "답변 대기",
  answered: "답변 완료",
  closed: "문의 종료",
};

const AI_NOTICE = "빠른 답변을 위해 AI의 도움을 받고 있어요";

export function InquiryGreeting({
  aiNotice,
  topics = [],
  picked = null,
  onTopic,
}: {
  aiNotice: boolean;
  topics?: string[];
  picked?: string | null;
  onTopic?: (topic: string) => void;
}) {
  return (
    <section
      data-slot="inquiry-greeting"
      className="ez:grid ez:max-w-180 ez:gap-3"
    >
      {aiNotice && <span className="ez:text-site-small ez:text-muted">{AI_NOTICE}</span>}
      {topics.length > 0 && (
        <span className="ez:flex ez:flex-wrap ez:gap-2">
          {topics.map((topic) => (
            <Button
              key={topic}
              variant="secondary"
              size="sm"
              className={cn(picked === topic && "ez:bg-surface-alt")}
              aria-pressed={picked === topic}
              onClick={onTopic && (() => onTopic(topic))}
            >
              {topic}
            </Button>
          ))}
        </span>
      )}
    </section>
  );
}

export function InquiryList({
  inquiries,
  href = (id) => `/inquiries/${id}`,
  action,
}: {
  inquiries: InquiryRow[];
  href?: (id: string) => string;
  action?: EmptyStateAction;
}) {
  if (!inquiries.length) return <EmptyState title="문의 내역 없음" action={action && { ...action, variant: "primary" }} />;
  return (
    <ul data-slot="inquiry-list" className={cn(lineList, "ez:max-w-180")}>
      {inquiries.map((q) => (
        <li key={q.id}>
          <NextLink
            href={href(q.id)}
            className={cn(
              "ez:grid ez:gap-site-text ez:border-0 ez:border-b ez:border-solid ez:border-primary-border ez:py-4 ez:text-fg ez:no-underline ez:hover:bg-surface-alt",
              q.image_url && "ez:grid-cols-[auto_minmax(0,1fr)] ez:items-center ez:gap-x-4"
            )}
          >
            {q.image_url && (
              <Photo src={q.image_url} alt="" sizes="56px" className="ez:row-span-2 ez:w-14 ez:aspect-[4/5]" />
            )}
            <span className="ez:flex ez:items-baseline ez:justify-between ez:gap-3">
              <span className="ez:line-clamp-1">
                {q.preview}
              </span>
              {q.status === "answered" ? (
                <StateMark>{STATUS[q.status]}</StateMark>
              ) : (
                <span className="ez:shrink-0 ez:text-site-small ez:text-muted">{STATUS[q.status]}</span>
              )}
            </span>
            <span className="ez:text-site-small ez:text-muted">
              {[
                q.product_name,
                q.order_number && `주문 ${q.order_number}`,
                kstMonthDayTime(q.last_message_at),
              ]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </NextLink>
        </li>
      ))}
    </ul>
  );
}

function StoreLogo({ src, name }: { src: string; name: string }) {
  return (
    <span data-slot="inquiry-logo" className="ez:relative ez:size-6 ez:shrink-0 ez:overflow-hidden ez:rounded-full ez:border ez:border-solid ez:border-site-line ez:bg-surface">
      <Image src={src} alt={name} fill unoptimized sizes="24px" className="ez:object-contain" />
    </span>
  );
}

export function InquiryThread({
  messages,
  store,
  aiNotice = false,
  footer,
  label,
  logo,
}: {
  messages: InquiryMessageView[];
  store: string;
  logo?: string | null;
  aiNotice?: boolean;
  footer?: ReactNode;
  label?: string;
}) {
  return (
    <section
      data-slot="inquiry-thread"
      className={label ? "ez:grid ez:gap-4 ez:md:grid-cols-[32%_minmax(0,1fr)] ez:md:gap-x-0" : "ez:grid ez:max-w-180 ez:gap-4"}
    >
      {aiNotice && <InquiryGreeting aiNotice />}
      {label && <span className="ez:text-site-small ez:text-muted ez:md:col-start-1 ez:md:row-start-1">{label}</span>}
      <ol className={cn(lineList, "ez:grid ez:gap-3", label && "ez:md:col-start-2")}>
        {messages.map((m, i) => (
          <li
            key={`${m.created_at}-${i}`}
            className="ez:grid ez:gap-1 ez:rounded-lg ez:bg-surface-alt ez:p-3.5"
          >
            <span className="ez:flex ez:items-center ez:gap-2 ez:text-site-small ez:text-muted">
              {m.author !== "customer" && logo ? (
                <StoreLogo src={logo} name={store} />
              ) : (
                <span className="ez:font-normal ez:text-fg">{m.author === "customer" ? "나" : store}</span>
              )}
              <span>{kstMonthDayTime(m.created_at)}</span>
            </span>
            <p className="ez:m-0 ez:whitespace-pre-wrap">{m.body}</p>
            {m.photos && m.photos.length > 0 && (
              <span className="ez:grid ez:grid-cols-3 ez:gap-2">
                {m.photos.map((src, k) => (
                  <Photo
                    key={src}
                    src={src}
                    alt={`보낸 사진 ${k + 1}`}
                    sizes="120px"
                    className="ez:[--nest-in:min(var(--ezd-radius-lg),0.875rem)] ez:[--nest-out:var(--ezd-radius-lg)] ez:[--nest-gap:0.875rem] ez:rounded-nest-in"
                  />
                ))}
              </span>
            )}
          </li>
        ))}
      </ol>
      {label && footer ? (
        <div data-slot="inquiry-reply" className="ez:min-w-0 ez:md:col-start-2 ez:[&_form]:max-w-none ez:[&_[data-slot=field]>label>span:first-child]:sr-only">
          {footer}
        </div>
      ) : (
        footer
      )}
    </section>
  );
}
