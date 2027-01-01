export function CountHint({ min, length, max }: { min: number; length: number; max: number }) {
  return (
    <>
      {min}자 이상 · <span className="ez:tabular-nums">{`${length.toLocaleString("ko-KR")} / ${max.toLocaleString("ko-KR")}`}</span>
    </>
  );
}
