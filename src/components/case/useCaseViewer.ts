import { useCallback, useMemo, useRef, useState } from "react";

import type { Project } from "@/data/types";
import { getCaseNeighbors } from "@/lib/projects";

/**
 * Open/close + prev/next state for the case modal.
 * `list` is the list currently on screen, so navigation follows the active filter.
 */
export function useCaseViewer(list: Project[]) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const originRef = useRef<HTMLElement | null>(null);
  const lastIdRef = useRef<string | null>(null);
  if (activeId) lastIdRef.current = activeId;

  const { index, prev, next } = useMemo(() => getCaseNeighbors(list, activeId), [list, activeId]);
  const project = index >= 0 ? (list[index] ?? null) : null;

  const open = useCallback((id: string, trigger: HTMLElement) => {
    originRef.current = trigger;
    setActiveId(id);
  }, []);

  const close = useCallback(() => setActiveId(null), []);
  const goPrev = useCallback(() => prev && setActiveId(prev.id), [prev]);
  const goNext = useCallback(() => next && setActiveId(next.id), [next]);

  /** Return focus to the card of the case being viewed (falls back to the opener). */
  const restoreFocus = useCallback(() => {
    const id = lastIdRef.current;
    const target =
      (id && document.querySelector<HTMLElement>(`[data-case-trigger="${id}"]`)) || originRef.current;
    target?.focus({ preventScroll: false });
  }, []);

  return { project, index, total: list.length, prev, next, open, close, goPrev, goNext, restoreFocus };
}

export type CaseViewer = ReturnType<typeof useCaseViewer>;
