/**
 * Datos por defecto para todas las páginas Markdown de content/.
 */
module.exports = {
  layout: "page.njk",
  eleventyComputed: {
    permalink: (data) => {
      if (data.permalink) return data.permalink;
      const input = data.page?.inputPath || "";
      if (input.includes("_index") || data.weight === 0) return "/";
      const stem = data.page?.fileSlug || "";
      if (!stem) return "/";
      return `/${stem}/`;
    },
  },
};
