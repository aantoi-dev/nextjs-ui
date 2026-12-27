import type { ReactNode } from "react";
/**
 * Splits a message into text and links: every web address becomes a link that
 * opens in a new tab. Line breaks are kept by the bubble (`white-space: pre-wrap`).
 * Only `http`, `https` and `www.` addresses become links, never another scheme.
 */
export declare function linkify(text: string, linkClassName?: string): ReactNode[];
