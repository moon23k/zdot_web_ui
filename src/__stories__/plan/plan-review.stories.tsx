import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ReactNode } from "react";
import { AccountShell, Button, Dialog, EmptyState, Field, FormStack, Notice, PageTitle, Photo, PhotoAttach, ReviewCard, ReviewForm, ReviewWriteList, SectionTitle, Sheet, SkeletonList, TextArea } from "../../index";
import { STAR_PATH, StarRow } from "../../components/star-row/star-row";
import { fieldset } from "../../blocks/parts/choice";
import { storyPhotos } from "../fixtures/brand";

const meta: Meta = { title: "Plan/Review", parameters: { layout: "fullscreen" } };
export default meta;

const done = async () => ({ ok: true as const });

const writable = [
  { order_item_id: "i1", product_name: "린넨 셔츠", option_label: "M", image_url: storyPhotos.bread, write_until: "2027-03-29T00:00:00Z" },
  { order_item_id: "i2", product_name: "머그컵", option_label: "화이트", image_url: storyPhotos.drip, write_until: "2027-03-30T00:00:00Z" },
];

const mine = [
  { id: "r1", rating: 5, body: "포장이 꼼꼼하고 빵이 아직 따뜻했어요.", product_name: "버터 크루아상", image_url: storyPhotos.pancake, hidden_reason: null },
  {
    id: "r2",
    rating: 4,
    body: "원두 향이 진하고 산미가 적어서 매일 아침 마시기 좋아요. 분쇄도도 요청한 대로 맞춰 주셨고 배송도 하루 만에 왔어요. 다음에는 더 큰 용량으로 주문하려고 합니다.",
    product_name: "드립백 세트",
    image_url: storyPhotos.drip,
    hidden_reason: null,
  },
  { id: "r3", rating: 2, body: "배송이 늦었어요.", product_name: "식빵", image_url: storyPhotos.bread, hidden_reason: "연락처 포함" },
];

function Shell({ current, children }: { current: string; children: ReactNode }) {
  return (
    <AccountShell current={current} main="shop" name="김온기" summary={[{ label: "적립금", value: "0원" }, { label: "쿠폰", value: "0" }]}>
      <div>{children}</div>
    </AccountShell>
  );
}

function Reviews({ writes, reviews }: { writes: typeof writable; reviews: typeof mine }) {
  return (
    <Shell current="/me/reviews">
      <PageTitle>리뷰</PageTitle>
      <div className="ez:mt-10">
        <SectionTitle size="heading">리뷰 작성</SectionTitle>
        <div className="ez:mt-3">
          {writes.length ? <ReviewWriteList items={writes} action={done} word="리뷰" /> : <EmptyState title="작성할 리뷰 없음" align="start" />}
        </div>
        <SectionTitle size="heading">작성한 리뷰</SectionTitle>
        <div className="ez:mt-3">
          <ul className="ez-lines">
            {reviews.map((r) => (
              <li key={r.id}>
                <ReviewCard review={{ rating: r.rating, body: r.body, name: "" }} product={{ name: r.product_name, cover_url: r.image_url }} />
                {r.hidden_reason && (
                  <div className="ez:grid ez:gap-3 ez:pb-8">
                    <Notice tone="error">숨김 사유 {r.hidden_reason}</Notice>
                    <Notice tone="state">이의 신청 완료</Notice>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}

export const NowFilled: StoryObj = { render: () => <Reviews writes={writable} reviews={mine} /> };

export const NowEmpty: StoryObj = { render: () => <Reviews writes={[]} reviews={[]} /> };

const FIX_CSS = `
.rvfix { display: grid; gap: 48px; }
.rvfix h2 + * { margin-top: 16px; }
.rvfix [data-slot=review-write-list] > li { border-color: var(--ez-color-site-line); }
.rvfix [data-slot=review-write-list] > li:first-child { padding-top: 0; }
.rvfix [data-slot=review-write-list] > li:last-child { border-bottom-width: 0; padding-bottom: 0; }
.rvfix [data-slot=review-form] [data-slot=photo] { width: 52px; aspect-ratio: 1; border-radius: var(--ez-radius-sm); overflow: hidden; }
.rvfix [data-slot=review-card] { gap: 16px; border-top-width: 0; padding-top: 0; }
.rvfix [data-slot=review-card] [data-el=body] { min-height: 0; }
.rvfix .rv-item + .rv-item { border-top: 1px solid var(--ez-color-site-line); padding-top: 32px; }
.rvfix .rv-item:last-child:not(.rv-hidden) [data-slot=review-card] { padding-bottom: 0; }
.rvfix .rv-hidden [data-slot=review-card] { padding-bottom: 12px; }
.rvfix .rv-hidden:not(:last-child) { padding-bottom: 32px; }
@media (max-width: 1023px) {
  .rvfix [data-slot=review-form] > div { flex-wrap: wrap; row-gap: 8px; }
  .rvfix [data-slot=review-form] fieldset { flex-basis: 100%; }
}
`;

function Fixed({ writes, reviews }: { writes: typeof writable; reviews: typeof mine }) {
  if (!writes.length && !reviews.length) {
    return (
      <Shell current="/me/reviews">
        <EmptyState title="작성할 리뷰 없음" />
      </Shell>
    );
  }
  return (
    <Shell current="/me/reviews">
      <style>{FIX_CSS}</style>
      <div className="rvfix">
        {writes.length > 0 && (
          <section>
            <SectionTitle size="heading">리뷰 작성</SectionTitle>
            <div>
              <ReviewWriteList items={writes} action={done} word="리뷰" />
            </div>
          </section>
        )}
        {reviews.length > 0 && (
          <section>
            <SectionTitle size="heading">작성한 리뷰</SectionTitle>
            <ul className="ez-lines">
              {reviews.map((r) => (
                <li key={r.id} className={r.hidden_reason ? "rv-item rv-hidden" : "rv-item"}>
                  <ReviewCard review={{ rating: r.rating, body: r.body, name: "" }} product={{ name: r.product_name, cover_url: r.image_url }} />
                  {r.hidden_reason && (
                    <div className="ez:grid ez:gap-3">
                      <Notice tone="error">숨김 사유 {r.hidden_reason}</Notice>
                      <Notice tone="state">이의 신청 완료</Notice>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Shell>
  );
}

export const FixFilled: StoryObj = { render: () => <Fixed writes={writable} reviews={mine} /> };

export const FixEmpty: StoryObj = { render: () => <Fixed writes={[]} reviews={[]} /> };

export const FixWrittenOnly: StoryObj = { render: () => <Fixed writes={[]} reviews={mine} /> };

export const NowWrittenOnly: StoryObj = { render: () => <Reviews writes={[]} reviews={mine} /> };

const RE_CSS = `
.rv2 { display: grid; }
.rv2-rows { margin: 0; padding: 0; list-style: none; }
.rv2-row { display: flex; align-items: center; gap: 16px; padding: 16px 0; border-bottom: 1px solid var(--ez-color-site-line); }
.rv2-row:last-child { border-bottom: 0; }
.rv2-text { display: grid; gap: 4px; min-width: 0; flex: 1; }
.rv2-item { display: grid; gap: 12px; padding: 32px 0; border-bottom: 1px solid var(--ez-color-site-line); }
.rv2-item:last-child { border-bottom: 0; }
.rv2-head { display: flex; align-items: center; gap: 16px; }
.rv2-meta { display: flex; align-items: center; gap: 12px; }
.rv2-body { max-width: 720px; }
.rv2-reply { display: grid; gap: 4px; max-width: 720px; padding-left: 16px; border-left: 1px solid var(--ez-color-site-line); }
.rv2-state { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; }
.rv2-pane { padding-top: 16px; }
.rv2-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rv2-side { display: grid; gap: 16px; min-width: 0; }
.rv2-head { min-width: 0; }
.rv2-due-d { display: none; }
@media (min-width: 768px) {
  .rv2 { max-width: 720px; }
  .rv2-due-m { display: none; }
  .rv2-due-d { display: block; flex-shrink: 0; }
  .rv2-row { gap: 16px 32px; }
  .rv2-row .rv2-ph { margin-right: -16px; }
  .rv2-item .rv2-text { grid-template-columns: minmax(0, 1fr) auto; column-gap: 32px; }
  .rv2-item .rv2-meta { display: contents; }
  .rv2-item .rv2-date { grid-column: 2; grid-row: 1; }
}
.rv2-box { display: grid; gap: 16px; }
.rv2-box form { display: grid; gap: 16px; }
.rv2-prod { display: flex; align-items: center; gap: 12px; min-width: 0; }
.rv2-stars { display: flex; margin-left: -6px; }
.rv2-stars label { width: 44px; }
.rv2-stars svg { width: 32px; height: 32px; }
.rv2-box [data-slot=field] label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.rv2-box textarea { min-height: 128px; }
.rv2-act { padding-top: 16px; }
.rv2-next { display: grid; gap: 4px; }
`;

const replies: Record<string, { text: string; date: string }> = { r2: { text: "분쇄도 요청 확인하고 보내 드렸어요. 다음 주문도 같은 굵기로 준비할게요.", date: "2026. 12. 21." } };
const dates: Record<string, string> = { r1: "2026. 12. 27.", r2: "2026. 12. 20.", r3: "2026. 12. 14.", r4: "2026. 12. 09." };
const appealed: Record<string, boolean> = { r4: true };
const mine2 = [...mine, { id: "r4", rating: 3, body: "생각보다 달았어요.", product_name: "자몽청", image_url: storyPhotos.pancake, hidden_reason: "비방 표현" }];

const tabBase = "ez:relative ez:shrink-0 ez:py-4 ez:text-site-lead ez:no-underline ez:hover:text-fg";
const tabOn = "ez:font-medium ez:text-fg ez:after:absolute ez:after:inset-x-0 ez:after:-bottom-px ez:after:h-px ez:after:bg-primary";

function Tabs({ at, counts }: { at: 0 | 1; counts: [number, number] }) {
  return (
    <nav aria-label="리뷰" className="ez:flex ez:gap-x-9 ez:overflow-x-auto ez:border-0 ez:border-b ez:border-solid ez:border-site-line">
      {["작성할 리뷰", "작성한 리뷰"].map((label, i) => (
        <a key={label} href="#" aria-current={i === at ? "page" : undefined} className={`${tabBase} ${i === at ? tabOn : "ez:text-muted"}`}>
          {label}
          {counts[i] ? <span className="ez:ml-1.5 ez:align-top ez:text-site-small ez:font-normal ez:text-primary">{counts[i]}</span> : null}
        </a>
      ))}
    </nav>
  );
}

function WriteRows({ items }: { items: typeof writable }) {
  return (
    <ul className="rv2-rows">
      {items.map((w) => (
        <li key={w.order_item_id} className="rv2-row">
          <Photo src={w.image_url} alt="" sizes="52px" iconClassName="ez:hidden" className="rv2-ph ez:size-13 ez:shrink-0 ez:rounded-sm" />
          <span className="rv2-text">
            <span className="rv2-name">{w.product_name}</span>
            <span className="ez:text-site-small ez:text-muted">
              {w.option_label}
              <span className="rv2-due-m"> · 작성 기한 <span className="ez:num">{w.write_until.slice(5, 7)}. {w.write_until.slice(8, 10)}.</span></span>
            </span>
          </span>
          <span className="rv2-due-d ez:text-site-small ez:text-muted">
            작성 기한 <span className="ez:num">{w.write_until.slice(5, 7)}. {w.write_until.slice(8, 10)}.</span>
          </span>
          <Button variant="outline" size="sm">리뷰 작성</Button>
        </li>
      ))}
    </ul>
  );
}

function WrittenRows({ items }: { items: typeof mine }) {
  return (
    <ul className="rv2-rows">
      {items.map((r) => (
        <li key={r.id} className="rv2-item">
          <div className="rv2-head">
            <Photo src={r.image_url} alt="" sizes="52px" iconClassName="ez:hidden" className="rv2-ph ez:size-13 ez:shrink-0 ez:rounded-sm" />
            <span className="rv2-text">
              <span className="rv2-name">{r.product_name}</span>
              <span className="rv2-meta ez:text-site-small">
                <StarRow rating={r.rating} />
                <span className="rv2-date ez:num ez:text-muted">{dates[r.id]}</span>
              </span>
            </span>
          </div>
          <div className="rv2-side">
            <p className="rv2-body ez:m-0 ez:whitespace-pre-line">{r.body}</p>
            {replies[r.id] && (
              <div className="rv2-reply ez:text-site-small">
                <span className="ez:text-muted">
                  판매자 · <span className="ez:num">{replies[r.id].date}</span>
                </span>
                <p className="ez:m-0">{replies[r.id].text}</p>
              </div>
            )}
            {r.hidden_reason && (
              <div className="rv2-state">
                <Notice tone="error">숨김 사유 {r.hidden_reason}</Notice>
                {appealed[r.id] ? <Notice tone="state">이의 신청 완료</Notice> : <Button variant="outline" size="sm">이의 신청</Button>}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Re({ at, writes, reviews, wait = false, children }: { at: 0 | 1; writes: typeof writable; reviews: typeof mine; wait?: boolean; children?: ReactNode }) {
  const rows = at === 0 ? writes.length : reviews.length;
  return (
    <Shell current="/me/reviews">
      <style>{RE_CSS}</style>
      <div className="rv2">
        <Tabs at={at} counts={wait ? [0, 0] : [writes.length, reviews.length]} />
        {wait ? (
          <div className="rv2-pane">
            <SkeletonList media />
          </div>
        ) : !rows ? (
          <EmptyState title={at === 0 ? "작성할 리뷰 없음" : "작성한 리뷰 없음"} />
        ) : at === 0 ? (
          <WriteRows items={writes} />
        ) : (
          <WrittenRows items={reviews} />
        )}
      </div>
      {children}
    </Shell>
  );
}

function Prod({ name, sub, src }: { name: string; sub: ReactNode; src: string }) {
  return (
    <div className="rv2-prod">
      <Photo src={src} alt="" sizes="52px" iconClassName="ez:hidden" className="ez:size-13 ez:shrink-0 ez:rounded-sm" />
      <span className="rv2-text">
        <span className="rv2-name">{name}</span>
        <span className="ez:text-site-small ez:text-muted">{sub}</span>
      </span>
    </div>
  );
}

function WriteBox({ sheet = false, sent = false }: { sheet?: boolean; sent?: boolean }) {
  const Box = sheet ? Sheet : Dialog;
  const w = writable[0];
  return (
    <Box open title="리뷰 작성" onOpenChange={() => {}}>
      {sent ? (
        <div className="rv2-box">
          <Notice tone="state">{w.product_name} 리뷰 작성 완료</Notice>
          <div className="rv2-next">
            <span className="ez:text-site-small ez:text-muted">작성할 리뷰</span>
            <WriteRows items={writable.slice(1)} />
          </div>
        </div>
      ) : (
        <div className="rv2-box">
          <Prod
            name={w.product_name}
            src={w.image_url}
            sub={w.option_label}
          />
          <form>
            <fieldset className={`${fieldset} rv2-stars`}>
              <legend className="ez:sr-only">{w.product_name} 별점</legend>
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="ez:flex ez:h-11 ez:w-8 ez:cursor-pointer ez:items-center ez:justify-center ez:rounded-md ez:text-star">
                  <input type="radio" name="rating" value={n} defaultChecked={n === 5} className="ez:sr-only" />
                  <span className="ez:sr-only">{n}점</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="ez:size-6">
                    <path fill="currentColor" d={STAR_PATH} />
                  </svg>
                </label>
              ))}
            </fieldset>
            <Field label="리뷰" hint={<>5자 이상 · <span className="ez:tabular-nums">43 / 2,000</span></>}>
              <TextArea name="body" defaultValue={"원단이 얇고 시원해서 여름 내내 입기 좋아요. 세탁 뒤에도 모양이 그대로예요."} />
            </Field>
            <PhotoAttach count={1} max={4} previews={[{ key: "p1", src: storyPhotos.bread }]} onPick={() => {}} onRemove={() => {}} />
            <div className="rv2-act">
              <Button type="submit" block>리뷰 등록</Button>
            </div>
          </form>
        </div>
      )}
    </Box>
  );
}

export const ReWrite: StoryObj = { render: () => <Re at={0} writes={writable} reviews={mine} /> };
export const ReWritten: StoryObj = { render: () => <Re at={1} writes={writable} reviews={mine2} /> };
export const ReWrittenEmpty: StoryObj = { render: () => <Re at={1} writes={writable} reviews={[]} /> };

function AppealBox({ sheet = false }: { sheet?: boolean }) {
  const Box = sheet ? Sheet : Dialog;
  const r = mine2[2];
  return (
    <Box open title="이의 신청" onOpenChange={() => {}}>
      <div className="rv2-box">
        <Prod name={r.product_name} src={r.image_url} sub={<Notice tone="error">숨김 사유 {r.hidden_reason}</Notice>} />
        <form>
          <Field label="이의 신청 사유" hint={<>5자 이상 · <span className="ez:tabular-nums">25 / 500</span></>}>
            <TextArea name="note" required minLength={5} maxLength={500} defaultValue="연락처가 아니라 주문 번호를 적은 글이에요." />
          </Field>
          <div className="rv2-act">
            <Button type="submit" block>이의 신청</Button>
          </div>
        </form>
      </div>
    </Box>
  );
}

export const ReAppealBox: StoryObj = { render: () => <Re at={1} writes={writable} reviews={mine2}><AppealBox /></Re> };
export const ReAppealSheet: StoryObj = { render: () => <Re at={1} writes={writable} reviews={mine2}><AppealBox sheet /></Re> };
export const ReWriteEmpty: StoryObj = { render: () => <Re at={0} writes={[]} reviews={[]} /> };
export const ReWait: StoryObj = { render: () => <Re at={0} writes={writable} reviews={mine} wait /> };
export const ReBoxDialog: StoryObj = { render: () => <Re at={0} writes={writable} reviews={mine}><WriteBox /></Re> };
export const ReBoxSheet: StoryObj = { render: () => <Re at={0} writes={writable} reviews={mine}><WriteBox sheet /></Re> };
export const ReSentDialog: StoryObj = { render: () => <Re at={0} writes={writable.slice(1)} reviews={mine}><WriteBox sent /></Re> };
export const ReSentSheet: StoryObj = { render: () => <Re at={0} writes={writable.slice(1)} reviews={mine}><WriteBox sheet sent /></Re> };
