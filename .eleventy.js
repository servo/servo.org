const MarkdownIt = require("markdown-it");
const MarkdownItAnchor = require("markdown-it-anchor");
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const pluginRss = require("@11ty/eleventy-plugin-rss").default;

module.exports = function(eleventyConfig) {
  eleventyConfig.setTemplateFormats(["md", "njk", "html", "css", "pdf", "liquid"]);

  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addPassthroughCopy({"assets/img": "img"});
  eleventyConfig.addPassthroughCopy({"assets/svg": "svg"});
  eleventyConfig.addPassthroughCopy({"assets/js": "js"});
  eleventyConfig.addPassthroughCopy({"node_modules/reveal.js/dist": "reveal.js/dist"});
  eleventyConfig.addPassthroughCopy({"node_modules/reveal.js/plugin": "reveal.js/plugin"});
  eleventyConfig.addPassthroughCopy({"assets/reveal.js-theme": "reveal.js/dist/theme"});
  eleventyConfig.addPassthroughCopy({"slides": "slides"});

  eleventyConfig.addShortcode("currentYear", () => `${new Date().getFullYear()}`);

  const markdown = MarkdownIt({
    html: true,
    typographer: true,
    linkify: true
  });
  markdown.linkify.set({ fuzzyLink: true });
  eleventyConfig.setLibrary("md", markdown.use(MarkdownItAnchor, {
    permalink: MarkdownItAnchor.permalink.linkInsideHeader({
      symbol: `
        <span class="icon hashlink"><i class="fas fa-link"></i></span>
      `,
    })
  }));

  eleventyConfig.addPlugin(syntaxHighlight);
  eleventyConfig.addPlugin(pluginRss, { htmlBasePluginOptions: { baseHref: "/" } });

  eleventyConfig.addCollection("recentBlogPosts", (collectionApi) => {
    let i =0;
    return collectionApi.getFilteredByTag("blog").reverse().filter((item) => {
      return i++ < 10;
    });
  })
  eleventyConfig.addCollection("frontpageBlogPosts", (collectionApi) => {
    let i =0;
    return collectionApi.getFilteredByTag("blog").reverse().filter((item) => {
      return i++ < 4;
    });
  })
}
