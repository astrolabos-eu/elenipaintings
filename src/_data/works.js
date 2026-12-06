import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("src/content/works");

export default function () {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({ slug: f.replace(/\.json$/, ""), ...JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) }))
    .filter((w) => !w.hidden)
    // newest first; works without a photo go last; then her own order; then title
    .sort(
      (a, b) =>
        (b.image ? 1 : 0) - (a.image ? 1 : 0) ||
        (b.year || 0) - (a.year || 0) ||
        (a.order || 0) - (b.order || 0) ||
        (a.title_en || "").localeCompare(b.title_en || "")
    );
}
