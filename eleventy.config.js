export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/_redirects": "_redirects" });
  eleventyConfig.addPassthroughCopy({ "src/admin/config.yml": "admin/config.yml" });
  eleventyConfig.ignores.add("src/content/**");

  eleventyConfig.addFilter("euro", (n) => (n || n === 0 ? "€" + Number(n).toLocaleString("el-GR") : ""));
  eleventyConfig.addFilter("t", function (key, lang) {
    const dict = this.ctx?.i18n || this.context?.environments?.i18n || {};
    const entry = dict[key];
    return entry ? entry[lang] || entry.el : key;
  });
  eleventyConfig.addFilter("title", (w, lang) => (lang === "el" ? w.title_el || w.title_en : w.title_en || w.title_el));
  eleventyConfig.addFilter("subtitle", (w, lang) => (lang === "el" ? (w.title_el ? w.title_en : "") : w.title_el || ""));
  eleventyConfig.addFilter("medium", (w, lang) => (lang === "el" ? w.medium_el || w.medium_en : w.medium_en || w.medium_el));
  eleventyConfig.addFilter("text", (w, lang) => (lang === "el" ? w.text_el || w.text_en : w.text_en || w.text_el));
  eleventyConfig.addFilter("workUrl", (w, lang) => (lang === "el" ? `/erga/${w.slug}/` : `/en/works/${w.slug}/`));
  eleventyConfig.addFilter("nl2br", (s) => (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n+/g, "<br>"));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "html"],
    htmlTemplateEngine: "njk",
  };
}
