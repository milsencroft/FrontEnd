/**
 * Each fragrance has its own colour theme (SKU Master Blueprint) and each region has one too.
 * The colours live in globals.css as design tokens; this file only picks the class, so anything that shows a
 * SKU or a region gets its theme automatically: themeOf({ sku }) or themeOf({ region }).
 */
interface Info { cls: string; name: string; place: string }
const SKUS: Record<string, Info> = {
  "MC-KER-001": { cls: "sku-pulari", name: "Pulari", place: "Keralam" },
  "MC-KER-002": { cls: "sku-jwalan", name: "Jwalan", place: "Keralam" },
  "MC-KER-003": { cls: "sku-malathi", name: "Malathi", place: "Keralam" },
  "MC-JAP-001": { cls: "sku-reimei", name: "Reimei", place: "Japan" },
  "MC-JAP-002": { cls: "sku-goken", name: "Goken", place: "Japan" },
  "MC-JAP-003": { cls: "sku-hanami", name: "Hanami", place: "Japan" },
};
const REGIONS: Record<string, string> = { keralam: "region-keralam", kerala: "region-keralam", japan: "region-japan" };

/** "MC-KER-001-50ML" -> "MC-KER-001" */
export const productCodeOf = (sku: string) => sku.replace(/-\d+ML$/i, "");

/** Class for whatever is at hand. A SKU wins over its region; unknown things get no theme (the brand defaults). */
export function themeOf(x: { product_code?: string | null; sku?: string | null; region?: string | null }): string {
  const code = x.product_code ?? (x.sku ? productCodeOf(x.sku) : null);
  if (code && SKUS[code]) return SKUS[code].cls;
  if (x.region && REGIONS[x.region.trim().toLowerCase()]) return REGIONS[x.region.trim().toLowerCase()];
  if (code) { const r = /^MC-(KER|JAP)-/.exec(code); if (r) return r[1] === "KER" ? "region-keralam" : "region-japan"; }
  return "";
}
export const skuTheme = (productCode: string) => themeOf({ product_code: productCode });
export const skuInfo = (productCode: string): Info | null => SKUS[productCode] ?? null;

/** Notes are stored top, then heart, then base. Nine notes show as a pyramid; any other list shows as one line. */
export function notePyramid(notes: string[]): { label: string; items: string[] }[] | null {
  return notes.length === 9 ? [{ label: "Top", items: notes.slice(0, 3) }, { label: "Heart", items: notes.slice(3, 6) }, { label: "Base", items: notes.slice(6) }] : null;
}
