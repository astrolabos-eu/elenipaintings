import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("src/content/works");

export default function () {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({ slug: f.replace(/\.json$/, ""), ...JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) }))
    .filter((w) => !w.hidden)
    // lighter copy for phones and normal screens (made by tools/make_small_images.py)
    .map((w) => {
      const m = /^\/images\/works\/([^/]+)\.jpe?g$/i.exec(w.image || "");
      if (m && fs.existsSync(path.resolve(`src/images/works/sm/${m[1]}.webp`))) {
        w.image_sm = `/images/works/sm/${m[1]}.webp`;
        // width of the small copy (longest side 1200px)
        w.image_sm_w = w.width && w.height ? Math.round((w.width * 1200) / Math.max(w.width, w.height, 1200)) : 1200;
      }
      return w;
    })
    // newest first; works without a photo go last; then her own order; then title
    .sort(
      (a, b) =>
        (b.image ? 1 : 0) - (a.image ? 1 : 0) ||
        (b.year || 0) - (a.year || 0) ||
        (a.order || 0) - (b.order || 0) ||
        (a.title_en || "").localeCompare(b.title_en || "")
    );
}
