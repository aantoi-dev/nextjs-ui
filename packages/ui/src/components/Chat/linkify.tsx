import type { ReactNode } from "react";

/** Web addresses: with a scheme, or starting with "www.". */
const URL_RE = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi;
/** Punctuation that ends a sentence rather than the address. */
const TRAILING = /[.,;:!?)\]}'"»]+$/;

/**
 * Splits a message into text and links: every web address becomes a link that
 * opens in a new tab. Line breaks are kept by the bubble (`white-space: pre-wrap`).
 * Only `http`, `https` and `www.` addresses become links, never another scheme.
 */
export function linkify(text: string, linkClassName?: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(URL_RE)) {
    const start = match.index;
    const url = match[0].replace(TRAILING, "");
    if (start > last) out.push(text.slice(last, start));
    const href = url.startsWith("www.") ? `https://${url}` : url;
    out.push(
      <a
        key={start}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {url}
      </a>,
    );
    last = start + url.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
