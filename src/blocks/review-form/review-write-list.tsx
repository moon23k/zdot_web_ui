"use client";

import { useState, type ReactNode } from "react";
import { Button } from "../../components/button";
import { Modal } from "../../components/modal";
import { Photo } from "../../components/photo";
import type { FormAction } from "../../types";
import { kstMonthDay } from "../../utils/format";
import { scriptOf } from "../../utils/writing";
import { lineList } from "../parts/line-item";
import { ReviewForm } from "./review-form";

export type ReviewWriteRow = {
  order_item_id: string;
  product_name: string;
  option_label?: string | null;
  write_until?: string | null;
  image_url?: string | null;
};

function Due({ until }: { until: string }) {
  return (
    <>
      작성 기한 <span className="ez:num">{kstMonthDay(until)}</span>
    </>
  );
}

function Rows({ items, word, onWrite }: { items: ReviewWriteRow[]; word: string; onWrite: (item: ReviewWriteRow) => void }) {
  return (
    <ul data-slot="review-write-list" className={lineList}>
      {items.map((item) => (
        <li
          key={item.order_item_id}
          className="ez:flex ez:items-center ez:gap-4 ez:border-0 ez:border-b ez:border-solid ez:border-site-line ez:py-4 ez:last:border-b-0 ez:md:gap-x-8"
        >
          {item.image_url !== undefined && (
            <Photo src={item.image_url} alt="" sizes="52px" iconClassName="ez:hidden" className="ez:size-13 ez:shrink-0 ez:rounded-sm ez:md:-mr-4" />
          )}
          <span className="ez:grid ez:min-w-0 ez:flex-1 ez:gap-1">
            <span className="ez:truncate">{item.product_name}</span>
            {(item.option_label || item.write_until) && (
              <span className="ez:text-site-small ez:text-muted">
                {item.option_label && <span data-script={scriptOf(item.option_label)}>{item.option_label}</span>}
                {item.write_until && (
                  <span className="ez:md:hidden">
                    {item.option_label && " · "}
                    <Due until={item.write_until} />
                  </span>
                )}
              </span>
            )}
          </span>
          {item.write_until && (
            <span className="ez:hidden ez:shrink-0 ez:text-site-small ez:text-muted ez:md:block">
              <Due until={item.write_until} />
            </span>
          )}
          <Button variant="outline" size="sm" aria-haspopup="dialog" aria-label={`${item.product_name} ${word} 작성`} onClick={() => onWrite(item)}>
            {word} 작성
          </Button>
        </li>
      ))}
    </ul>
  );
}

export function ReviewWriteList({ items, action, word = "후기", empty }: { items: ReviewWriteRow[]; action: FormAction; word?: string; empty?: ReactNode }) {
  const [writing, setWriting] = useState<ReviewWriteRow | null>(null);
  const [sent, setSent] = useState(false);
  const write = (item: ReviewWriteRow) => {
    setWriting(item);
    setSent(false);
  };
  const submit: FormAction = async (last, data) => {
    const next = await action(last, data);
    if (next.ok) setSent(true);
    return next;
  };
  const rest = items.filter((item) => item.order_item_id !== writing?.order_item_id);
  const list = sent ? rest : items;
  return (
    <>
      {list.length > 0 ? <Rows items={list} word={word} onWrite={write} /> : empty}
      <Modal open={Boolean(writing)} onOpenChange={(open) => !open && setWriting(null)} title={`${word} 작성`}>
        {writing && (
          <ReviewForm
            key={writing.order_item_id}
            layout="stack"
            orderItemId={writing.order_item_id}
            productName={writing.product_name}
            option={writing.option_label}
            imageSrc={writing.image_url}
            action={submit}
            word={word}
          />
        )}
        {sent && rest.length > 0 && (
          <div data-slot="review-write-next" className="ez:grid ez:gap-1">
            <span className="ez:text-site-small ez:text-muted">작성할 {word}</span>
            <Rows items={rest} word={word} onWrite={write} />
          </div>
        )}
      </Modal>
    </>
  );
}
