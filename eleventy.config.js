/**
 * Eleventy configuration — Julie Laiymani portfolio
 *
 * - Pages and templates live in /src
 * - Original project images stay in /assets/projects/<project>/ (never modified)
 * - Optimised copies (WebP + JPEG, several widths) are generated into /_site/img/
 */
import fs from "node:fs";
import path from "node:path";
import Image from "@11ty/eleventy-img";

const IMAGE_WIDTHS = [640, 1024, 1600, 2400, "auto"]; // "auto" = original width, never upscaled
const IMAGE_FORMATS = ["webp", "jpeg"];

const escapeAttr = (value = "") =>
  String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * {% image src, alt, sizes, options %}
 * src      path from the repository root, e.g. "assets/projects/koolsa/koolsa-cover.png"
 * alt      alternative text ("" for a decorative image)
 * sizes    the HTML sizes attribute (how wide the image is displayed)
 * options  { class, position, eager }
 *          position = CSS object-position used when the image is cropped (e.g. "50% 30%")
 *
 * If the file does not exist yet, a labelled placeholder is rendered instead,
 * so a missing mockup never breaks the build.
 */
async function imageShortcode(src, alt = "", sizes = "100vw", options = {}) {
  const { class: className = "", position = "", eager = false } = options;

  if (!fs.existsSync(src)) {
    return `<div class="img-missing ${escapeAttr(className)}" role="img" aria-label="${escapeAttr(alt)}"><span>${escapeAttr(path.basename(src))}</span></div>`;
  }

  const metadata = await Image(src, {
    widths: IMAGE_WIDTHS,
    formats: IMAGE_FORMATS,
    outputDir: "_site/img/",
    urlPath: "/img/",
    sharpJpegOptions: { quality: 82, mozjpeg: true },
    sharpWebpOptions: { quality: 80 },
  });

  const attributes = {
    alt,
    sizes,
    loading: eager ? "eager" : "lazy",
    decoding: "async",
  };
  if (eager) attributes.fetchpriority = "high";
  if (className) attributes.class = className;
  if (position) attributes.style = `object-position: ${position}`;

  return Image.generateHTML(metadata, attributes);
}

/**
 * {% video src, label, options %}
 * src      path from the repository root to a web-ready MP4 (see assets/projects/<project>/web/)
 *          A poster image with the same name and .jpg extension is used while loading,
 *          when motion is reduced, or when the video cannot play.
 * label    short description for screen readers
 * options  { fit: "cover" | "contain", position, class }
 *
 * Videos are muted, never play sound, and only start when visible (see main.js).
 * A Pause/Play button is always available (WCAG 2.2.2).
 */
function videoShortcode(src, label = "", options = {}) {
  const { fit = "cover", position = "", class: className = "" } = options;
  if (!fs.existsSync(src)) {
    return `<div class="img-missing" role="img" aria-label="${escapeAttr(label)}"><span>${escapeAttr(path.basename(src))}</span></div>`;
  }
  const url = "/" + src;
  const poster = url.replace(/\.mp4$/, ".jpg");
  const style = `object-fit: ${fit};${position ? ` object-position: ${position};` : ""}`;
  return `<div class="media-video ${escapeAttr(className)}" data-video>
  <video class="media-video__el" muted loop playsinline preload="none" poster="${escapeAttr(poster)}" aria-label="${escapeAttr(label)}" style="${style}">
    <source src="${escapeAttr(url)}" type="video/mp4">
  </video>
  <button class="video-toggle" type="button" aria-pressed="false" hidden>Pause</button>
</div>`;
}

export default function (eleventyConfig) {
  // Static files copied as they are
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "assets/fonts" });
  eleventyConfig.addPassthroughCopy({ "src/assets/css": "assets/css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/favicon": "assets/favicon" });
  eleventyConfig.addPassthroughCopy("assets/projects/*/web"); // web-ready videos + posters
  eleventyConfig.addPassthroughCopy("CNAME"); // custom domain for GitHub Pages

  // Rebuild when CSS/JS or a project image changes
  eleventyConfig.addWatchTarget("src/assets/");
  eleventyConfig.addWatchTarget("assets/projects/");

  eleventyConfig.addAsyncShortcode("image", imageShortcode);
  eleventyConfig.addShortcode("video", videoShortcode);

  // True when a gallery file is a video
  eleventyConfig.addFilter("isVideo", (file) => /\.mp4$/i.test(file));

  // Path of a file inside a project's image folder
  eleventyConfig.addFilter("projectAsset", (file, slug) => `assets/projects/${slug}/${file}`);

  // File name without extension (temporary alt text, as requested)
  eleventyConfig.addFilter("baseName", (file) => path.basename(file, path.extname(file)));

  // Two-digit numbering: 1 -> "01"
  eleventyConfig.addFilter("pad", (n) => String(n).padStart(2, "0"));

  // The next `count` projects after the current one (wraps around, never includes the current one)
  eleventyConfig.addFilter("otherProjects", (projects, currentUrl, count = 3) => {
    const index = projects.findIndex((p) => p.url === currentUrl);
    const others = [];
    for (let i = 1; i < projects.length && others.length < count; i++) {
      others.push(projects[(index + i) % projects.length]);
    }
    return others;
  });

  // Projects sorted by the `order` field of each project file
  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByTag("project").sort((a, b) => a.data.order - b.data.order)
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
