import { describe, expect, it } from "vitest";
import { parseVideoUrl } from "./video";

describe("parseVideoUrl", () => {
  it("recognises YouTube links", () => {
    expect(parseVideoUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ").kind).toBe("youtube");
    expect(parseVideoUrl("https://youtu.be/dQw4w9WgXcQ").kind).toBe("youtube");
  });

  it("recognises Vimeo links, including unlisted hashes", () => {
    const source = parseVideoUrl("https://vimeo.com/123456789/abcdef1234");
    expect(source.kind).toBe("vimeo");
    if (source.kind === "vimeo") expect(source.embedUrl).toContain("h=abcdef1234");
  });

  it("treats anything else as a direct video file", () => {
    expect(parseVideoUrl("https://example.com/clip.mp4")).toEqual({
      kind: "file",
      src: "https://example.com/clip.mp4",
    });
  });
});
