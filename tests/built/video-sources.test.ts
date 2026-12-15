import { describe, expect, it } from "vitest";
import { builtPages } from "./dist";

/*
 * How a video picks its file and when it downloads (docs/media.md, "Video"). A <source> of a video
 * carries no `media`: Safari reads it before the stylesheet has loaded, finds that it does not
 * match, and never picks a source, so the video never plays there. What keeps a video from
 * downloading with reduced motion is `preload="none"` on every video, and a script that raises it
 * or plays only while motion is allowed.
 *
 * CI has no browser, so that a video loads and plays in Safari and in Chrome, and that none
 * downloads with reduced motion, is measured in the pull request that changes Video.astro. The
 * guard at the end fails when the script that loads the first video early is removed.
 */
const pages = builtPages()
  .map(({ path, html }) => ({
    path,
    html,
    videos: html.match(/<video\b[\s\S]*?<\/video>/g) ?? [],
  }))
  .filter(({ videos }) => videos.length > 0);
const withVideo = pages.map((page) => [page.path, page] as const);
/** The home, in both languages and under its alias: its first video is the one that loads early. */
const homes = ["/", "/en", "/home"];

describe("video sources", () => {
  it("finds the videos of the home and about pages", () => {
    expect(pages.map(({ path }) => path).sort()).toEqual([
      "/",
      "/about",
      "/en",
      "/en/about",
      "/home",
    ]);
  });

  it.each(withVideo)("puts no media query on a source on %s", (_, page) => {
    const sources = page.videos.flatMap(
      (video) => video.match(/<source\b[^>]*>/g) ?? [],
    );

    expect(sources.filter((source) => /\smedia=/.test(source))).toEqual([]);
  });

  it.each(withVideo)("offers WebM, then MP4, on %s", (_, page) => {
    const types = page.videos.map((video) =>
      [...video.matchAll(/<source\b[^>]*\btype=(?:'|")(video\/\w+)/g)].map(
        ([, type]) => type,
      ),
    );

    expect(types).toEqual(page.videos.map(() => ["video/webm", "video/mp4"]));
  });

  it.each(withVideo)("downloads no video by itself on %s", (_, page) => {
    const preloads = page.videos.map(
      (video) => /\spreload="([^"]*)"/.exec(video)?.[1],
    );

    expect(preloads).toEqual(page.videos.map(() => "none"));
  });
});

describe("guards for what CI cannot see", () => {
  it.each(withVideo)("ships the script that loads on %s", (path, page) => {
    const script = [
      ...page.html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g),
    ]
      .map(([, body]) => body ?? "")
      .find((body) => body.includes("[data-media-video]"));
    const eager = page.html.match(/<div\b[^>]*\bdata-eager\b[^>]*>/g) ?? [];

    expect({
      found: script !== undefined,
      onlyWithMotion:
        script?.includes("(prefers-reduced-motion: no-preference)") ?? false,
      raisesPreload: /\.preload\s*=\s*["'`]auto["'`]/.test(script ?? ""),
      eager: eager.length,
    }).toEqual({
      found: true,
      onlyWithMotion: true,
      raisesPreload: true,
      eager: homes.includes(path) ? 1 : 0,
    });
  });
});
