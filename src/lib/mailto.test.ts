import { describe, expect, it } from "vitest";
import { buildMailtoLink } from "./mailto";

describe("buildMailtoLink", () => {
  it("addresses the email to the site owner with the sender in the body", () => {
    const link = buildMailtoLink("me@example.com", "Ana", "ana@client.com", "Hi there & hello");
    expect(link.startsWith("mailto:me@example.com?subject=")).toBe(true);
    const body = decodeURIComponent(link.split("&body=")[1] ?? "");
    expect(body).toBe("Hi there & hello\n\n— Ana (ana@client.com)");
  });
});
