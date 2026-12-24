"use client";

import { startTransition, useOptimistic, useState } from "react";
import { Button } from "../../components/button";
import { Icon } from "../../components/icon";
import { attempt, formOf, type DataAction } from "../../utils/attempt";

export function LikeButton({ id, liked, action }: { id: string; liked: boolean; action: DataAction }) {
  const [shown, show] = useOptimistic(liked);
  const [error, setError] = useState<string | null>(null);
  const press = () =>
    startTransition(async () => {
      show(!shown);
      const failed = await attempt(() => action(formOf({ product: id, liked: shown ? "1" : "0" })));
      startTransition(() => setError(failed));
    });
  return (
    <span data-slot="like-button" className="ez:relative ez:inline-flex">
      <Button variant="outline" icon aria-pressed={shown} aria-label={shown ? "찜 취소" : "찜하기"} onClick={press}>
        <Icon name="heart" className={shown ? "ez:fill-current ez:text-primary" : undefined} />
      </Button>
      {error && (
        <span role="alert" className="ez:text-site-caption ez:text-danger ez:absolute ez:right-0 ez:bottom-full ez:mb-4 ez:bg-surface ez:whitespace-nowrap">
          {error}
        </span>
      )}
    </span>
  );
}
