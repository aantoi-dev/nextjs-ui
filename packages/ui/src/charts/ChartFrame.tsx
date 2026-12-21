"use client";

import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { useElementSize, type ElementSize } from "../hooks/useElementSize";
import { cx } from "../utils/cx";
import styles from "./Chart.module.css";

/** Size used before the frame is measured (server rendering, tests). */
const FALLBACK = { width: 640, height: 288 };

export interface ChartTooltip {
  /** Anchor point in px, inside the frame. */
  x: number;
  y: number;
  content: ReactNode;
  /** Plain text read by screen readers when the point becomes active. */
  text: string;
}

export interface ChartRender {
  svg: ReactNode;
  tooltip: ChartTooltip | null;
}

export interface ChartFrameProps {
  /** Accessible name of the chart. */
  label: string;
  /** Hint read after the name, e.g. how to move between points. */
  hint: string;
  /** CSS height of the plot. */
  height: string;
  /** Number of categories the cursor moves through. */
  count: number;
  /** Category under an x coordinate in px, for a plot of this width. */
  indexAt: (x: number, width: number) => number;
  render: (size: { width: number; height: number }, active: number | null) => ChartRender;
  className?: string;
  style?: CSSProperties;
}

/** Beside the point, on the side with room; kept inside the frame's width either way. */
function placeTooltip(anchor: { x: number; y: number }, tip: ElementSize, frame: ElementSize) {
  const gap = 14;
  const fitsRight = anchor.x + gap + tip.width <= frame.width;
  const left = fitsRight ? anchor.x + gap : anchor.x - gap - tip.width;
  const clamp = (v: number, room: number) => Math.max(0, Math.min(v, room));
  return {
    left: clamp(left, frame.width - tip.width),
    top: clamp(anchor.y - tip.height / 2, frame.height - tip.height),
  };
}

/**
 * Shared shell of the interactive charts: measures itself, draws the SVG at its
 * real size, follows the pointer and the arrow keys, shows the tooltip and
 * announces the active point.
 */
export function ChartFrame({
  label,
  hint,
  height,
  count,
  indexAt,
  render,
  className,
  style,
}: ChartFrameProps) {
  const [sizeRef, measured] = useElementSize<HTMLDivElement>();
  const [tooltipRef, tip] = useElementSize<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const focused = useRef(false);
  const hintId = useId();

  const size = {
    width: measured.width || FALLBACK.width,
    height: measured.height || FALLBACK.height,
  };
  const current = active !== null && active < count ? active : null;
  const { svg, tooltip } = render(size, current);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (count === 0) return;
    const last = count - 1;
    const from = current ?? last;
    let next: number | null;
    switch (event.key) {
      case "ArrowLeft":
        next = Math.max(0, from - 1);
        break;
      case "ArrowRight":
        next = Math.min(last, from + 1);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      case "Escape":
        next = null;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(next);
  };

  const followPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (count === 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const scale = rect.width ? size.width / rect.width : 1;
    setActive(indexAt((event.clientX - rect.left) * scale, size.width));
  };

  return (
    <div
      ref={sizeRef}
      role="group"
      aria-label={label}
      aria-describedby={hintId}
      tabIndex={0}
      className={cx(styles.frame, className)}
      style={{ ...style, height }}
      onKeyDown={onKeyDown}
      onFocus={() => {
        focused.current = true;
        setActive((a) => a ?? (count ? count - 1 : null));
      }}
      onBlur={() => {
        focused.current = false;
        setActive(null);
      }}
      onPointerDown={followPointer}
      onPointerMove={followPointer}
      onPointerLeave={() => {
        if (!focused.current) setActive(null);
      }}
    >
      <svg
        className={styles.svg}
        viewBox={`0 0 ${size.width} ${size.height}`}
        width="100%"
        height="100%"
        aria-hidden="true"
        focusable="false"
      >
        {svg}
      </svg>
      {tooltip && (
        <div
          ref={tooltipRef}
          className={styles.tooltip}
          style={placeTooltip(tooltip, tip, size)}
          aria-hidden="true"
        >
          {tooltip.content}
        </div>
      )}
      <span id={hintId} className={styles.srOnly}>
        {hint}
      </span>
      <span className={styles.srOnly} aria-live="polite">
        {tooltip?.text ?? ""}
      </span>
    </div>
  );
}
