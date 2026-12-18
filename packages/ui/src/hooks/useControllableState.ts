"use client";

import { useCallback, useState } from "react";

/**
 * State that a parent may control: `value` wins when defined, otherwise the
 * component keeps its own state starting at `defaultValue`. `onChange` is called
 * on every change either way.
 */
export function useControllableState<V>(
  value: V | undefined,
  defaultValue: V,
  onChange: ((value: V) => void) | undefined,
): [V, (value: V) => void] {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const set = useCallback(
    (next: V) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [controlled ? value : inner, set];
}
