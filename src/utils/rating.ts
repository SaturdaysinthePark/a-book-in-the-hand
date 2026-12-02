// rating.ts — one place for how star ratings are parsed, formatted and drawn.
// Ratings are 1–5 in quarter steps (x, x.25, x.5, x.75; never written as x.00).

/** Parse anything rating-like to a quarter-step number in [1, 5], or null if unrated. */
export function normRating(v: unknown): number | null {
	const n = typeof v === 'number' ? v : parseFloat(String(v ?? ''));
	if (!Number.isFinite(n) || n <= 0) return null;
	return Math.min(5, Math.max(1, Math.round(n * 4) / 4));
}

/** Fill fraction (0–1) of each of the five stars: 3.75 → [1, 1, 1, 0.75, 0]. */
export function starFills(rating: number): number[] {
	return Array.from({ length: 5 }, (_, i) => Math.max(0, Math.min(1, rating - i)));
}

/** "4", "3.5", "3.75" — never "4.00". */
export function fmtRating(rating: number): string {
	return String(Number(rating.toFixed(2)));
}

/**
 * Width (in the 16-unit star viewBox) of the clip that reveals `fill` of a star.
 * Mapped by visible area, not linear width: a star's arm tips are thin, so a linear
 * quarter shows almost nothing. 0.25 → 6.2, 0.5 → 8 (centre), 0.75 → 9.8.
 * Keep in sync with paintStars() in pages/book-reviews/index.astro.
 */
export function starClipWidth(fill: number): number {
	return 8 + (fill - 0.5) * 7.2;
}

/** The star outline used everywhere (16×16 viewBox). */
export const STAR_PATH = 'M8 1.5l2 4.5 4.8.4-3.6 3.2 1.1 4.8L8 11.9 3.7 14.4l1.1-4.8L1.2 6.4 6 6z';
