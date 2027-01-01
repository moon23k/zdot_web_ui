"use client";

import { useState, type ReactNode } from "react";
import { Button } from "../../components/button";
import { Modal } from "../../components/modal";
import { Photo } from "../../components/photo";
import { StarRow } from "../../components/star-row";
import type { FormAction } from "../../types";
import { kstDate } from "../../utils/format";
import { lineList } from "../parts/line-item";
import { Notice } from "../parts/notice";
import { ReviewAppeal } from "./review-appeal";

export type MyReview = {
  id: string;
  rating: number;
  body: string;
  created_at: string;
  status?: string | null;
  reply?: string | null;
  replied_at?: string | null;
  hidden_reason?: string | null;
  appeal_note?: string | null;
  product_name?: string | null;
  image_url?: string | null;
};

function Product({ review, children }: { review: MyReview; children: ReactNode }) {
  return (
    <div className="ez:flex ez:min-w-0 ez:items-center ez:gap-4">
      {review.image_url !== undefined && (
        <Photo src={review.image_url} alt="" sizes="52px" iconClassName="ez:hidden" className="ez:size-13 ez:shrink-0 ez:rounded-sm" />
      )}
      {children}
    </div>
  );
}

export function MyReviewList({ items, appealAction }: { items: MyReview[]; appealAction: FormAction }) {
  const [appealing, setAppealing] = useState<MyReview | null>(null);
  const appeal: FormAction = async (last, data) => {
    const next = await appealAction(last, data);
    if (next.ok) setAppealing(null);
    return next;
  };
  return (
    <>
      <ul data-slot="my-review-list" className={lineList}>
        {items.map((r) => (
          <li key={r.id} className="ez:grid ez:gap-3 ez:border-0 ez:border-b ez:border-solid ez:border-site-line ez:py-8 ez:last:border-b-0">
            <Product review={r}>
              <span className="ez:grid ez:min-w-0 ez:flex-1 ez:gap-1 ez:md:grid-cols-[minmax(0,1fr)_auto] ez:md:gap-x-8">
                {r.product_name && <span className="ez:truncate">{r.product_name}</span>}
                <span className="ez:flex ez:items-center ez:gap-3 ez:text-site-small ez:md:contents">
                  <StarRow rating={r.rating} className="ez:md:col-start-1" />
                  <span className="ez:num ez:text-muted ez:md:col-start-2 ez:md:row-start-1">{kstDate(r.created_at)}</span>
                </span>
              </span>
            </Product>
            <div className="ez:grid ez:min-w-0 ez:gap-4">
              <p className="ez:m-0 ez:whitespace-pre-line">{r.body}</p>
              {r.reply && (
                <div data-slot="my-review-reply" className="ez:grid ez:gap-1 ez:border-0 ez:border-l ez:border-solid ez:border-site-line ez:pl-4 ez:text-site-small">
                  <span className="ez:text-muted">
                    판매자{r.replied_at && <> · <span className="ez:num">{kstDate(r.replied_at)}</span></>}
                  </span>
                  <p className="ez:m-0 ez:whitespace-pre-line">{r.reply}</p>
                </div>
              )}
              {r.status === "hidden" && (
                <div className="ez:flex ez:flex-wrap ez:items-center ez:gap-x-3 ez:gap-y-1">
                  <Notice tone="error">숨김 사유 {r.hidden_reason}</Notice>
                  {r.appeal_note ? (
                    <Notice tone="state">이의 신청 완료</Notice>
                  ) : (
                    <Button variant="outline" size="sm" aria-haspopup="dialog" onClick={() => setAppealing(r)}>
                      이의 신청
                    </Button>
                  )}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
      <Modal open={Boolean(appealing)} onOpenChange={(open) => !open && setAppealing(null)} title="이의 신청">
        {appealing && (
          <>
            <Product review={appealing}>
              <span className="ez:grid ez:min-w-0 ez:flex-1 ez:gap-1">
                {appealing.product_name && <span className="ez:truncate">{appealing.product_name}</span>}
                <Notice tone="error">숨김 사유 {appealing.hidden_reason}</Notice>
              </span>
            </Product>
            <ReviewAppeal reviewId={appealing.id} action={appeal} />
          </>
        )}
      </Modal>
    </>
  );
}
