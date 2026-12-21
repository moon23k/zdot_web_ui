"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";
import type { BrandHero as Hero, HeroBackground, HeroEffect, HeroEdit, HeroMark } from "./types";

export const HERO_TAP = { background: "background", line: "line", photo: "photo" } as const;

const DIRECTION = { down: "180deg", diagonal: "160deg", right: "90deg" } as const;

const FALLBACK = "var(--ez-color-fg)";

const MOTION_CSS = `
.zh-in-fade{animation:zh-fade .7s ease both}
.zh-in-push{animation:zh-push-in .7s cubic-bezier(.2,.7,.2,1) both}.zh-out-push{animation:zh-push-out .7s cubic-bezier(.2,.7,.2,1) both}
.zh-in-stack{animation:zh-stack-in .7s cubic-bezier(.2,.7,.2,1) both}.zh-out-stack{animation:zh-stack-out .7s ease both}
.zh-in-zoom{animation:zh-zoom-in .7s ease both}.zh-out-zoom{animation:zh-zoom-out .7s ease both}
.zh-in-coverflow{animation:zh-cover-in .8s cubic-bezier(.2,.7,.2,1) both}.zh-out-coverflow{animation:zh-cover-out .8s cubic-bezier(.2,.7,.2,1) both}
.zh-in-flip{animation:zh-flip-in .35s ease-out .35s both}.zh-out-flip{animation:zh-flip-out .35s ease-in both}
@keyframes zh-fade{from{opacity:0}}
@keyframes zh-push-in{from{transform:translateX(105%)}}@keyframes zh-push-out{to{transform:translateX(-105%)}}
@keyframes zh-stack-in{from{transform:translateY(110%)}}@keyframes zh-stack-out{to{transform:scale(.92);opacity:.4}}
@keyframes zh-zoom-in{from{transform:scale(.8);opacity:0}}@keyframes zh-zoom-out{to{transform:scale(1.06);opacity:0}}
@keyframes zh-cover-in{from{transform:perspective(1200px) translateX(70%) rotateY(-40deg) scale(.8)}}
@keyframes zh-cover-out{to{transform:perspective(1200px) translateX(-70%) rotateY(40deg) scale(.8)}}
@keyframes zh-flip-in{from{transform:perspective(1200px) rotateY(-90deg)}}@keyframes zh-flip-out{to{transform:perspective(1200px) rotateY(90deg)}}
@media (prefers-reduced-motion:reduce){[class*="zh-in-"],[class*="zh-out-"]{animation:none!important}}
`;

export function heroBackgroundStyle(back: HeroBackground | null | undefined): CSSProperties {
  if (!back) return { background: FALLBACK };
  if (back.kind === "solid") return { background: back.color };
  if (back.kind === "gradient") {
    if (back.direction === "radial") return { background: `radial-gradient(circle at 50% 30%, ${back.start}, ${back.end} 70%)` };
    return { background: `linear-gradient(${DIRECTION[back.direction]}, ${back.start}, ${back.end})` };
  }
  return { background: FALLBACK };
}

function BackgroundImage({ back }: { back: HeroBackground | null | undefined }) {
  if (!back || back.kind !== "image") return null;
  const blur = Math.round((back.blur / 100) * 24);
  const light = 1 + back.brightness / 100;
  return (
    <div
      aria-hidden
      className="ez:absolute ez:-inset-8"
      style={{
        backgroundImage: `url("${back.url.replace(/"/g, "%22")}")`,
        backgroundSize: "cover",
        backgroundPosition: `${back.x * 100}% ${back.y * 100}%`,
        filter: `blur(${blur}px) brightness(${light})`,
      }}
    />
  );
}

const REDUCE = "(prefers-reduced-motion: reduce)";

function watchReduce(change: () => void): () => void {
  if (typeof window.matchMedia !== "function") return () => undefined;
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}

function useReducedMotion(): boolean {
  return useSyncExternalStore(
    watchReduce,
    () => typeof window.matchMedia === "function" && window.matchMedia(REDUCE).matches,
    () => false,
  );
}

function useCycle(count: number, seconds: number, still: boolean): { at: number; from: number | null } {
  const [state, setState] = useState<{ at: number; from: number | null }>({ at: 0, from: null });
  useEffect(() => {
    if (count < 2 || still) return;
    const timer = window.setInterval(() => setState((s) => ({ at: (s.at + 1) % count, from: s.at % count })), seconds * 1000);
    return () => window.clearInterval(timer);
  }, [count, seconds, still]);
  if (count < 2 || still) return { at: 0, from: null };
  return { at: state.at % count, from: state.from === null ? null : state.from % count };
}

const EDIT_BOX = "ez:-mx-2 ez:min-w-1/2 ez:border ez:border-white ez:px-2";

function Caption({ index, count, line, editing }: { index: number; count: number; line: string | null; editing: boolean }) {
  return (
    <div className="ez:absolute ez:inset-x-0 ez:bottom-0 ez:bg-linear-to-t ez:from-overlay ez:to-transparent ez:px-5 ez:pt-16 ez:pb-5 ez:text-white ez:lg:px-7 ez:lg:pb-6">
      {count > 1 && <p className="ez:m-0 ez:brand-label ez:text-white/70">{`${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`}</p>}
      {(line || editing) && (
        <p data-hero-tap={HERO_TAP.line} data-index={index} data-script={line ? scriptOf(line) : undefined} className={cn("ez:m-0 ez:mt-site-text ez:font-display ez:text-site-heading ez:font-normal ez:lg:text-site-title", editing && EDIT_BOX)}>
          {line || "\u00a0"}
        </p>
      )}
    </div>
  );
}

function Card({ url, alt, index, className }: { url: string; alt: string; index: number; className?: string }) {
  return (
    <div data-hero-tap={HERO_TAP.photo} data-index={index} className={cn("ez:absolute ez:inset-0 ez:overflow-hidden ez:rounded-sm", className)}>
      <Image src={url} alt={alt} fill unoptimized preload={index === 0} sizes="(max-width: 1024px) 62vw, 32vw" className="ez:object-cover" />
    </div>
  );
}

function Wide({ hero, name, tagline, effect, at, from, editing }: { hero: Hero; name: string; tagline: string | null; effect: HeroEffect; at: number; from: number | null; editing: boolean }) {
  const n = hero.photos.length;
  const side = (i: number) => hero.photos[(i + n) % n];
  const line = (i: number) => hero.photos[i].line?.trim() || (i === 0 ? tagline : null);
  const moving = effect !== "none" && from !== null && from !== at;
  return (
    <div className="ez:absolute ez:inset-x-0 ez:top-18 ez:bottom-24 ez:flex ez:items-center ez:justify-center ez:lg:bottom-28">
      <div className="ez:relative ez:aspect-3/4 ez:h-[min(100%,82vw)] ez:lg:aspect-3/2 ez:lg:h-[min(100%,37vw)]">
        {[-1, 1].map((d) => (
          <div key={`${d}-${at}`} aria-hidden className={cn("ez:absolute ez:inset-0 ez:opacity-45 zh-in-fade", d < 0 ? "ez:-translate-x-[82%] ez:scale-82" : "ez:translate-x-[82%] ez:scale-82")}>
            <Card url={side(at + d).url} alt="" index={(at + d + n) % n} />
          </div>
        ))}
        <div className="ez:absolute ez:inset-0 ez:overflow-hidden ez:rounded-sm">
          {moving && from !== null && <Card key={`out-${from}`} url={hero.photos[from].url} alt="" index={from} className={`zh-out-${effect}`} />}
          <div key={`in-${at}`} className={cn("ez:absolute ez:inset-0", moving && `zh-in-${effect}`)}>
            <Card url={hero.photos[at].url} alt={at === 0 ? name : ""} index={at} />
            <Caption index={at} count={n} line={line(at)} editing={editing} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Side({ hero, name, tagline, effect, editing }: { hero: Hero; name: string; tagline: string | null; effect: HeroEffect; editing: boolean }) {
  const photo = hero.photos[0];
  const line = photo.line?.trim() || tagline;
  return (
    <>
      <div
        data-hero-tap={HERO_TAP.photo}
        data-index={0}
        className={cn("ez:absolute ez:inset-y-0 ez:right-0 ez:w-[78%] ez:lg:w-[62%]", effect !== "none" && "zh-in-fade")}
        style={{ maskImage: "linear-gradient(to right, transparent, black 45%)", WebkitMaskImage: "linear-gradient(to right, transparent, black 45%)" }}
      >
        <Image src={photo.url} alt={name} fill unoptimized preload sizes="(max-width: 1024px) 78vw, 62vw" className="ez:object-cover" />
      </div>
      {(line || editing) && (
        <p data-hero-tap={HERO_TAP.line} data-index={0} data-script={line ? scriptOf(line) : undefined} className={cn("ez:absolute ez:bottom-28 ez:left-7 ez:m-0 ez:max-w-[70%] ez:font-display ez:text-site-heading ez:font-normal ez:text-white ez:lg:bottom-32 ez:lg:left-12 ez:lg:max-w-[40%] ez:lg:text-site-display-sm", editing && EDIT_BOX)}>
          {line || "\u00a0"}
        </p>
      )}
    </>
  );
}

function Loupe({ mark, color }: { mark: HeroMark; color: string | null }) {
  return (
    <span aria-hidden className="ez:pointer-events-none ez:absolute ez:z-20 ez:flex ez:size-16 ez:-translate-x-1/2 ez:-translate-y-1/2 ez:items-center ez:justify-center ez:rounded-full ez:border-2 ez:border-white" style={{ left: `${mark.x * 100}%`, top: `${mark.y * 100}%` }}>
      <span className="ez:size-8 ez:rounded-full ez:border-2 ez:border-white" style={color ? { background: color } : undefined} />
    </span>
  );
}

export function BrandHero({ hero, name, tagline, edit = null }: { hero: Hero; name: string; tagline: string | null; edit?: HeroEdit | null }) {
  const reduced = useReducedMotion();
  const still = reduced || edit !== null;
  const mark = edit?.mark ?? null;
  const effect = still ? "none" : hero.motion.effect;
  const cycle = useCycle(hero.photos.length, hero.motion.seconds, still || hero.motion.effect === "none");
  const at = edit ? Math.min(Math.max(edit.at, 0), Math.max(hero.photos.length - 1, 0)) : cycle.at;
  const from = edit ? null : cycle.from;
  const editing = edit?.line === true;
  if (!hero.photos.length) return null;
  return (
    <section data-slot="brand-hero" data-hero-tap={HERO_TAP.background} className="ez:relative ez:h-svh ez:min-h-160 ez:overflow-hidden ez:lg:h-[min(100svh,56.25vw)]" style={heroBackgroundStyle(hero.background)}>
      <style>{MOTION_CSS}</style>
      <BackgroundImage back={hero.background} />
      <p data-script={scriptOf(name)} className="ez:absolute ez:top-0 ez:left-7 ez:z-10 ez:m-0 ez:flex ez:h-18 ez:items-center ez:brand-label ez:text-white ez:lg:left-12">
        {name.toUpperCase()}
      </p>
      {hero.photos.length === 1 ? <Side hero={hero} name={name} tagline={tagline} effect={effect} editing={editing} /> : <Wide hero={hero} name={name} tagline={tagline} effect={effect} at={at} from={from} editing={editing} />}
      {mark && <Loupe mark={mark} color={hero.background?.kind === "solid" ? hero.background.color : null} />}
    </section>
  );
}
