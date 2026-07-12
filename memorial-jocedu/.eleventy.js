/**
 * Eleventy (11ty) — generador opcional si no usas Antigravity CLI.
 * Sirve content/*.md y copia assets/ a la salida.
 */
module.exports = function (eleventyConfig) {
  // Solo assets publicables (no backups de placeholders IA)
  eleventyConfig.addPassthroughCopy({
    "assets/site.css": "assets/site.css",
    "assets/memorial.js": "assets/memorial.js",
    "assets/catalog.json": "assets/catalog.json",
    "assets/videos.json": "assets/videos.json",
    "assets/instagram-posts.json": "assets/instagram-posts.json",
    "assets/ar-markers.json": "assets/ar-markers.json",
    "assets/images": "assets/images",
    "assets/videos": "assets/videos",
    "assets/qr": "assets/qr",
  });
  eleventyConfig.ignores.add("assets/images/_ai_placeholders_backup/**");
  eleventyConfig.ignores.add("assets/videos/_ai_placeholders_backup/**");
  eleventyConfig.ignores.add("assets/images/originales/**");

  // Ignorar checklist / drafts internos (no _index.md)
  eleventyConfig.ignores.add("content/media-map.md");
  eleventyConfig.ignores.add("content/00-fuentes-documentales.md");

  eleventyConfig.addCollection("pages", (collectionApi) => {
    return collectionApi
      .getFilteredByGlob("content/**/*.md")
      .filter((item) => !item.inputPath.includes("media-map"))
      .sort((a, b) => (a.data.weight ?? 99) - (b.data.weight ?? 99));
  });

  return {
    dir: {
      input: "content",
      includes: "../layouts",
      output: "_site",
      data: "../_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
    pathPrefix: "/",
  };
};
