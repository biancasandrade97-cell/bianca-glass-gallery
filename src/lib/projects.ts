import type { CategoryId } from "@/data/categories";
import type { Project } from "@/data/types";

export const ALL_FILTER = "todos" as const;
export type FilterId = CategoryId | typeof ALL_FILTER;

export function filterProjects(projects: Project[], filter: FilterId): Project[] {
  if (filter === ALL_FILTER) return projects;
  return projects.filter((p) => p.categories.includes(filter));
}

export function countByCategory(projects: Project[]): Record<string, number> {
  const counts: Record<string, number> = { [ALL_FILTER]: projects.length };
  for (const p of projects) for (const c of p.categories) counts[c] = (counts[c] ?? 0) + 1;
  return counts;
}

/** Neighbours inside the list currently shown (respects the active filter). */
export function getCaseNeighbors(list: Project[], id: string | null) {
  const index = id ? list.findIndex((p) => p.id === id) : -1;
  return {
    index,
    prev: index > 0 ? (list[index - 1] ?? null) : null,
    next: index >= 0 ? (list[index + 1] ?? null) : null,
  };
}

/* ---------- Asymmetric mosaic ---------- */

export interface MosaicSlot {
  /** Columns spanned on the 12-column desktop grid */
  span: number;
  /** Aspect ratio of the row's lead card; followers stretch to the same height */
  ratio: string | null;
  /** Odd last card spans both tablet columns */
  fullOnTablet: boolean;
}

type Row = { span: number; ratio?: string }[];

/** Desktop rows: every row adds up to 12 columns. */
export const CASES_ROWS: Row[] = [
  [{ span: 7, ratio: "16 / 10" }, { span: 5 }],
  [{ span: 4, ratio: "4 / 5" }, { span: 8 }],
  [{ span: 6, ratio: "3 / 2" }, { span: 6 }],
  [{ span: 4, ratio: "1 / 1" }, { span: 4 }, { span: 4 }],
  [{ span: 8, ratio: "16 / 9" }, { span: 4 }],
  [{ span: 5, ratio: "1 / 1" }, { span: 7 }],
];

export const FEATURED_ROWS: Row[] = [
  [{ span: 7, ratio: "16 / 9" }, { span: 5 }],
  [{ span: 4, ratio: "4 / 3" }, { span: 4 }, { span: 4 }],
  [{ span: 5, ratio: "1 / 1" }, { span: 7 }],
];

const LEFTOVER: Record<number, Row> = {
  1: [{ span: 12, ratio: "21 / 9" }],
  2: [{ span: 6, ratio: "3 / 2" }, { span: 6 }],
  3: [{ span: 4, ratio: "4 / 5" }, { span: 4 }, { span: 4 }],
};

export function computeMosaicLayout(count: number, rows: Row[] = CASES_ROWS): MosaicSlot[] {
  const slots: MosaicSlot[] = [];
  let r = 0;
  while (slots.length < count) {
    const remaining = count - slots.length;
    let row: Row = rows[r % rows.length] ?? LEFTOVER[1]!;
    if (remaining < row.length) row = LEFTOVER[remaining] ?? LEFTOVER[1]!;
    row.forEach((cell, i) =>
      slots.push({ span: cell.span, ratio: i === 0 ? (cell.ratio ?? "4 / 3") : null, fullOnTablet: false }),
    );
    r++;
  }
  const last = slots[slots.length - 1];
  if (count % 2 === 1 && last) last.fullOnTablet = true;
  return slots;
}
