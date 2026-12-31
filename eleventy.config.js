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
import sharp from "sharp";                     // comes with eleventy-img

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
  // --ar = the image's own proportions (used by the horizontal strip of the project pages)
  const largest = metadata.jpeg[metadata.jpeg.length - 1];
  attributes.style = `--ar: ${largest.width} / ${largest.height};${position ? ` object-position: ${position};` : ""}`;

  return Image.generateHTML(metadata, attributes);
}

/**
 * {% video src, label, options %}
 * src      path from the repository root to a web-ready MP4 (see assets/projects/<project>/web/)
 *          A poster image with the same name and .jpg extension is used while loading,
 *          when motion is reduced, or when the video cannot play.
 * label    short description for screen readers
 * options  { fit: "cover" | "contain", position, class, fallback, autoplay, preload }
 *          fallback = true: the still image under the video takes over when the video
 *                     fails, or when motion is reduced (main.js, data-video-fallback)
 *                     "poster": no image under it (gallery): the video stays on its
 *                     poster image when motion is reduced
 *          autoplay / preload: default true / "auto" (Index preview: false / "none",
 *                     main.js starts it only when it is shown)
 *
 * Videos are muted, never play sound, and only start when visible (see main.js).
 */
/**
 * Width and height of a JPEG file (reads its header only), or null.
 * Gives the proportions of a video from its poster image.
 */
function jpegSize(file) {
  try {
    const data = fs.readFileSync(file);
    let i = 2;
    while (i < data.length) {
      if (data[i] !== 0xff) { i++; continue; }
      const marker = data[i + 1];
      if (marker >= 0xc0 && marker <= 0xc3) {
        return { height: data.readUInt16BE(i + 5), width: data.readUInt16BE(i + 7) };
      }
      i += 2 + data.readUInt16BE(i + 2);
    }
  } catch (e) {}
  return null;
}

function videoShortcode(src, label = "", options = {}) {
  const { fit = "cover", position = "", class: className = "", fallback = false, autoplay = true, preload = "auto", start = 0 } = options;
  // start (seconds, e.g. 1.5): the first play begins there, later loops start at 0.
  // Started by main.js (no autoplay attribute, which would show the first frame),
  // with <name>-start.jpg as poster (the frame at `start`) when that file exists.
  const startAt = Number(start) > 0 ? Number(start) : 0;
  if (!fs.existsSync(src)) {
    return `<div class="img-missing" role="img" aria-label="${escapeAttr(label)}"><span>${escapeAttr(path.basename(src))}</span></div>`;
  }
  const url = "/" + src;
  const startPoster = src.replace(/\.mp4$/, "-start.jpg");
  const poster = startAt && fs.existsSync(startPoster) ? "/" + startPoster : url.replace(/\.mp4$/, ".jpg");
  const style = `object-fit: ${fit};${position ? ` object-position: ${position};` : ""}`;
  // Proportions of the video (from its poster), so its frame has the right shape before it loads
  const size = jpegSize(src.replace(/\.mp4$/, ".jpg"));
  const ratio = size ? ` style="--ar: ${size.width} / ${size.height}"` : "";
  return `<div class="media-video ${escapeAttr(className)}" data-video${fallback ? ` data-video-fallback="${fallback === "poster" ? "poster" : "still"}"` : ""}${ratio}>
  <video class="media-video__el"${autoplay && !startAt ? " autoplay" : ""}${startAt ? ` data-video-start="${startAt}"` : ""} muted loop playsinline preload="${escapeAttr(preload)}" poster="${escapeAttr(poster)}" aria-label="${escapeAttr(label)}" style="${style}">
    <source src="${escapeAttr(url)}" type="video/mp4">
  </video>
</div>`;
}

/**
 * {% glow src %}: a 64 px picture of the light a still image gives (data URI,
 * less than 1 KB), for the ambient light of the Index and of the project pages
 * (main.css, sections 27 and 28). For a video: its still (…-start.jpg or ….jpg).
 * Every pixel is its main colour (70 %, black doesn't count: a yellow logo on
 * black gives yellow) mixed with the image itself (30 %), already soft: phones show it
 * without any CSS blur.
 */
const glowCache = new Map();
async function glowShortcode(src) {
  if (/\.mp4$/i.test(src)) {
    src = [src.replace(/\.mp4$/i, "-start.jpg"), src.replace(/\.mp4$/i, ".jpg")].find((f) => fs.existsSync(f)) || "";
  }
  if (!src || !fs.existsSync(src)) return "data:,";
  const key = `${src}:${fs.statSync(src).mtimeMs}`;           // one calculation per file while "npm start" runs
  if (!glowCache.has(key)) glowCache.set(key, glowLight(src));
  return glowCache.get(key);
}
async function glowLight(src) {
  const size = 64;
  const pixels = await sharp(src).resize(size, size, { fit: "cover" }).removeAlpha().toColourspace("srgb").raw().toBuffer();
  const sum = [0, 0, 0];
  for (let i = 0; i < pixels.length; i += 3) {
    const weight = (Math.max(pixels[i], pixels[i + 1], pixels[i + 2]) / 255) ** 2;
    for (let c = 0; c < 3; c++) sum[c] += pixels[i + c] * weight;
  }
  const top = Math.max(...sum) || 1;
  const main = sum.map((v) => (v / top) * 235);              // as bright from one project to the next
  const light = Buffer.from(pixels.map((v, i) => Math.round(main[i % 3] * 0.7 + v * 0.3)));
  const webp = await sharp(light, { raw: { width: size, height: size, channels: 3 } }).blur(8).webp({ quality: 80 }).toBuffer();
  return `data:image/webp;base64,${webp.toString("base64")}`;
}

export default function (eleventyConfig) {
  // Static files copied as they are
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "assets/fonts" });
  eleventyConfig.addPassthroughCopy("assets/fonts/*.woff2"); // type tests: Apfel Grotezk, Fraunces
  // Build number for ?v= on main.css / main.js (base.njk): a new one at every build
  eleventyConfig.addGlobalData("build", () => Date.now());
  eleventyConfig.addPassthroughCopy({ "src/assets/css": "assets/css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/favicon": "assets/favicon" });
  eleventyConfig.addPassthroughCopy("assets/images/astrerisk*.svg"); // the asterisk (main.css, masks); -square: the header on phones
  eleventyConfig.addPassthroughCopy("assets/images/favicon.png"); // 30/12: the favicon (base.njk)
  eleventyConfig.addPassthroughCopy("assets/projects/*/web"); // web-ready videos + posters
  eleventyConfig.addPassthroughCopy("CNAME"); // custom domain for GitHub Pages

  // Rebuild when CSS/JS or a project image changes
  eleventyConfig.addWatchTarget("src/assets/");
  eleventyConfig.addWatchTarget("assets/projects/");

  eleventyConfig.addAsyncShortcode("image", imageShortcode);
  eleventyConfig.addShortcode("video", videoShortcode);
  eleventyConfig.addAsyncShortcode("glow", glowShortcode);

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
