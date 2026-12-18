import requestSvg from "@/assets/icons/request.svg?raw";

type IconDef = {
  viewBox: string;
  body: string;
  filled?: boolean;
};

// оставляем только содержимое <svg>…</svg>, без внешнего тега и его width/height
const inner = (svg: string) =>
  svg
    .replace(/^[\s\S]*?<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .trim();

// иконки-обводки в сетке 64×64
const stroked = (body: string): IconDef => ({ viewBox: "0 0 64 64", body });

export const processIcons = {
  request: {
    // квадратный viewBox с полями: иконка получается той же ширины, что остальные
    viewBox: "-2.7 -7.2 35.4 35.4",
    filled: true,
    body: inner(requestSvg),
  },
  calculation: stroked(
    '<rect x="15" y="6" width="34" height="52" rx="4"/><rect x="22" y="13" width="20" height="10" rx="1.5"/><path d="M23 33h.01M32 33h.01M41 33h.01M23 41h.01M32 41h.01M41 41h.01M23 49h.01M32 49h.01M41 49h.01"/>',
  ),
  acceptance: stroked(
    '<path d="M10 28l22-11 22 11v19L32 58 10 47zM10 28l22 11 22-11M32 39v19M32 3v14M26 11l6 6 6-6"/>',
  ),
  sorting: stroked(
    '<rect x="7" y="7" width="21" height="21" rx="3"/><rect x="36" y="7" width="21" height="21" rx="3"/><rect x="7" y="36" width="21" height="21" rx="3"/><path d="M36 47h21M49 39l8 8-8 8"/>',
  ),
  shipment: stroked(
    '<path d="M4 16h34v30H4zM38 26h12l10 11v9H38z"/><circle cx="16" cy="51" r="5"/><circle cx="48" cy="51" r="5"/>',
  ),
  delivery: stroked(
    '<path d="M32 59C20 45 14 37 14 27a18 18 0 0136 0c0 10-6 18-18 32z"/><circle cx="32" cy="27" r="7"/>',
  ),
} satisfies Record<string, IconDef>;

export type ProcessIcon = keyof typeof processIcons;