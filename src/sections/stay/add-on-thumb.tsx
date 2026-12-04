import { Photo } from "../../components/photo";
import { cn } from "../../utils/cn";

export function AddOnThumb({ src, className }: { src: string | null; className?: string }) {
  if (!src) return null;
  return <Photo src={src} alt="" sizes="64px" className={cn("ez:size-16 ez:shrink-0 ez:aspect-square ez:rounded-md", className)} />;
}
