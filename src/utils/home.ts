const ANCHOR = "/#";

function element(value: object): boolean {
  return "$$typeof" in value;
}

export function homeHref(href: string, home?: string | null): string {
  return home && home !== "/" && href.startsWith(ANCHOR) ? `${home}${href.slice(1)}` : href;
}

export function homeAnchors<T>(value: T, home?: string | null): T {
  if (!home || home === "/") return value;
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return homeHref(v, home);
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype && !element(v)) {
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    }
    return v;
  };
  return walk(value) as T;
}
