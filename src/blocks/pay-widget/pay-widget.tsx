"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "../../components/button";
import { won } from "../../utils/format";
import { Notice } from "../parts/notice";
import { Status } from "../parts/status";
import { loadScript } from "../../utils/script";

type Widgets = {
  setAmount: (amount: { currency: "KRW"; value: number }) => Promise<void>;
  renderPaymentMethods: (opts: { selector: string }) => Promise<unknown>;
  renderAgreement: (opts: { selector: string }) => Promise<unknown>;
  requestPayment: (opts: Record<string, string>) => Promise<void>;
};

type TossWindow = Window & {
  TossPayments?: (clientKey: string) => { widgets: (opts: { customerKey: string }) => Widgets };
};

const SDK = "https://js.tosspayments.com/v2/standard";

function loadSdk(): Promise<void> {
  return loadScript(SDK, () => Boolean((window as TossWindow).TossPayments));
}

export type PayRequest = {
  clientKey: string;
  orderId: string;
  orderName: string;
  amount: number;
  successUrl: string;
  failUrl: string;
};

type BuyerProtection = "escrow" | "guarantee" | "insurance";

const PROTECTION: Record<BuyerProtection, string> = {
  escrow: "에스크로",
  guarantee: "채무지급보증",
  insurance: "소비자피해보상보험",
};

export function PayWidget({
  request,
  mock,
  agreement = true,
  protection = null,
  buttonAmount = true,
}: {
  request: PayRequest;
  mock?: boolean;
  agreement?: boolean;
  protection?: BuyerProtection | null;
  buttonAmount?: boolean;
}) {
  const widgets = useRef<Widgets | null>(null);
  const [ready, setReady] = useState(Boolean(mock));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (mock) return;
    let alive = true;
    loadSdk()
      .then(async () => {
        const toss = (window as TossWindow).TossPayments;
        if (!toss || !alive) return;
        const w = toss(request.clientKey).widgets({ customerKey: "ANONYMOUS" });
        await w.setAmount({ currency: "KRW", value: request.amount });
        await w.renderPaymentMethods({ selector: "#ez-pay-methods" });
        if (agreement) await w.renderAgreement({ selector: "#ez-pay-agreement" });
        widgets.current = w;
        if (alive) setReady(true);
      })
      .catch(() => setError("결제창을 불러오지 못했어요. 새로고침 후 다시 시도해 주세요."));
    return () => {
      alive = false;
    };
  }, [mock, agreement, request.clientKey, request.amount]);

  const pay = async (method: "mock" | "vbank" = "mock") => {
    if (mock) {
      const url = new URL(request.successUrl, window.location.origin);
      url.searchParams.set("paymentKey", `${method}_${request.orderId}_${Date.now()}`);
      url.searchParams.set("orderId", request.orderId);
      url.searchParams.set("amount", String(request.amount));
      window.location.assign(url.toString());
      return;
    }
    await widgets.current?.requestPayment({
      orderId: request.orderId,
      orderName: request.orderName,
      successUrl: new URL(request.successUrl, window.location.origin).toString(),
      failUrl: new URL(request.failUrl, window.location.origin).toString(),
    });
  };

  return (
    <div data-slot="pay-widget" className="ez:grid ez:gap-3">
      <div id="ez-pay-methods" />
      {agreement && <div id="ez-pay-agreement" />}
      {error && <Notice tone="error">{error}</Notice>}
      <Button block onClick={() => pay()} disabled={!ready}>
        {buttonAmount ? <>{won(request.amount)} 결제하기</> : "결제하기"}
      </Button>
      {mock && (
        <Button block variant="secondary" onClick={() => pay("vbank")}>
          가상계좌 테스트 결제
        </Button>
      )}
      {protection && (
        <Status icon="shield" className="ez:justify-self-center">
          구매안전 서비스({PROTECTION[protection]}) 가입 스토어
        </Status>
      )}
    </div>
  );
}
