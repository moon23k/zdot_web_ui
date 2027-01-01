"use client";

import { useState } from "react";
import { Icon } from "../../components/icon";
import { IconButton } from "../../components/icon-button";
import type { Schemas } from "../../types";
import { cn } from "../../utils/cn";
import { kstDueTime } from "../../utils/format";
import { numeralStep } from "../../utils/styles";
import { InfoCard } from "./info-card";
import { SummaryRows } from "./summary-rows";

function CopyButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <>
      <IconButton onClick={copy} aria-label={label} className={className}>
        <Icon name={copied ? "check" : "copy"} />
      </IconButton>
      <span role="status" className="ez:sr-only">
        {copied ? "복사됨" : ""}
      </span>
    </>
  );
}

export function OrderNumber({ number, className }: { number: string; className?: string }) {
  return (
    <dl data-slot="order-number" className={cn("ez:m-0 ez:grid ez:justify-items-center ez:gap-1", className)}>
      <dt className="ez:text-site-small ez:text-muted">주문번호</dt>
      <dd className={cn(numeralStep, "ez:m-0 ez:flex ez:items-center ez:justify-center ez:gap-1 ez:text-site-heading ez:text-fg")}>
        {number}
        <CopyButton text={number} label="주문번호 복사" className="ez:-mr-3" />
      </dd>
    </dl>
  );
}

export function DepositInfo({ deposit, className }: { deposit: Schemas["DepositOut"]; className?: string }) {
  return (
    <InfoCard aria-label="입금 정보" data-slot="deposit-info" className={cn("ez:gap-4", className)}>
      <SummaryRows lead={{ label: "입금 금액", value: deposit.amount }} />
      <div className="ez:flex ez:items-center ez:justify-between ez:gap-3 ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:p-4">
        <span className="ez:grid ez:min-w-0 ez:gap-1">
          <span className={cn(numeralStep, "ez:flex ez:flex-wrap ez:gap-x-2 ez:text-site-item")}>
            <span>{deposit.bank_name}</span>
            <span className="ez:num">{deposit.account_number}</span>
          </span>
          {deposit.holder && <span className="ez:text-site-small ez:text-muted">예금주 {deposit.holder}</span>}
        </span>
        <CopyButton text={deposit.account_number} label="복사" className="ez:-mr-3 ez:shrink-0" />
      </div>
      <SummaryRows after={[{ label: "입금 기한", value: kstDueTime(deposit.due_at) }]} />
      <span className="ez:text-site-small ez:text-muted">기한 초과 시 주문 자동 취소</span>
    </InfoCard>
  );
}
