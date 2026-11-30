import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getSnapshot(): boolean {
  return typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(QUERY).matches;
}

/** Server renders assume full motion; the real preference arrives after hydration. */
function getServerSnapshot(): boolean {
  return false;
}

/**
 * `prefers-reduced-motion: reduce`, resolved on the client after hydration.
 *
 * framer-motion's own hook reads the preference while the page is still being
 * rendered on the server, where it is always false, and never re-renders — so a
 * visitor who asked for less motion would keep the animated markup that the
 * server sent. This hook starts at the server value and re-renders once the
 * browser's real preference is known.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
