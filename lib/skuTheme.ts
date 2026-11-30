/** Each fragrance has its own colour theme (see the SKU Master Blueprint). The colours live in globals.css as design tokens; this only picks the class. */
const THEMES: Record<string, string> = {
  "MC-KER-001": "sku-pulari", "MC-KER-002": "sku-jwalan", "MC-KER-003": "sku-malathi",
  "MC-JAP-001": "sku-reimei", "MC-JAP-002": "sku-goken", "MC-JAP-003": "sku-hanami",
};
export const skuTheme = (productCode: string) => THEMES[productCode] ?? "";

/** Notes are stored top, then heart, then base. Nine notes show as a pyramid; any other list shows as one line. */
export function notePyramid(notes: string[]): { label: string; items: string[] }[] | null {
  return notes.length === 9 ? [{ label: "Top", items: notes.slice(0, 3) }, { label: "Heart", items: notes.slice(3, 6) }, { label: "Base", items: notes.slice(6) }] : null;
}
