import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("src/content/handmade");

export default function () {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({ slug: f.replace(/\.json$/, ""), ...JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) }))
    .filter((h) => !h.hidden)
    .sort((a, b) => (a.sold ? 1 : 0) - (b.sold ? 1 : 0) || (a.order || 0) - (b.order || 0));
}
