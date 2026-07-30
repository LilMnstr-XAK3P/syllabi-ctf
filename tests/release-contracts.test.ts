import { readFile, readdir } from "node:fs/promises";
import { extname, join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFile(path, "utf8");

async function collect(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name);
      return entry.isDirectory() ? collect(path) : [path];
    }),
  );
  return nested.flat();
}

function cssRule(css: string, selector: string): string {
  const rules = css.matchAll(/([^{}]+)\{([^{}]*)\}/g);
  for (const rule of rules) {
    const selectors = rule[1]!
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    if (selectors.includes(selector)) return rule[2]!;
  }
  throw new Error(`CSS rule not found: ${selector}`);
}

function cssRuleWithProperties(
  css: string,
  selector: string,
  properties: string[],
): string {
  const rules = css.matchAll(/([^{}]+)\{([^{}]*)\}/g);
  for (const rule of rules) {
    const selectors = rule[1]!
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    const body = rule[2]!;
    if (
      selectors.includes(selector) &&
      properties.every((property) =>
        new RegExp(`(?:^|;)\\s*${property}\\s*:`, "i").test(body),
      )
    )
      return body;
  }
  throw new Error(
    `CSS rule not found with ${properties.join(", ")}: ${selector}`,
  );
}

function declaration(rule: string, property: string): string {
  const match = rule.match(
    new RegExp(`(?:^|;)\\s*${property}\\s*:\\s*([^;]+)`, "i"),
  );
  if (!match) throw new Error(`CSS declaration not found: ${property}`);
  return match[1]!.trim();
}

function rgb(hex: string): [number, number, number] {
  const normalized = hex.toLowerCase();
  const expanded =
    normalized.length === 4
      ? `#${normalized
          .slice(1)
          .split("")
          .map((digit) => `${digit}${digit}`)
          .join("")}`
      : normalized;
  if (!/^#[0-9a-f]{6}$/.test(expanded))
    throw new Error(`Expected a literal hex color, received: ${hex}`);
  return [
    Number.parseInt(expanded.slice(1, 3), 16),
    Number.parseInt(expanded.slice(3, 5), 16),
    Number.parseInt(expanded.slice(5, 7), 16),
  ];
}

function luminance(hex: string): number {
  const channels = rgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!;
}

function contrast(foreground: string, background: string): number {
  const light = Math.max(luminance(foreground), luminance(background));
  const dark = Math.min(luminance(foreground), luminance(background));
  return (light + 0.05) / (dark + 0.05);
}

describe("pilot release contracts", () => {
  it("contains no remote origin or external-network runtime path", async () => {
    const runtimeFiles = [
      "index.html",
      ...(await collect("public")),
      ...(await collect("src")),
    ].filter((file) =>
      [".css", ".html", ".js", ".json", ".ts", ".tsx", ".webmanifest"].includes(
        extname(file),
      ),
    );
    const contents = await Promise.all(
      runtimeFiles.map(async (file) => ({ file, source: await read(file) })),
    );

    const forbidden = [
      { label: "remote HTTP(S) origin", pattern: /https?:\/\//i },
      { label: "protocol-relative origin", pattern: /["'`](?:\/\/)[^/"'`]/ },
      { label: "fetch", pattern: /\bfetch\s*\(/ },
      { label: "XMLHttpRequest", pattern: /\bXMLHttpRequest\b/ },
      { label: "WebSocket", pattern: /\bWebSocket\b/ },
      { label: "EventSource", pattern: /\bEventSource\b/ },
      { label: "sendBeacon", pattern: /\bsendBeacon\b/ },
      {
        label: "service-worker registration",
        pattern: /\bserviceWorker\s*\.\s*register\b/,
      },
    ];

    for (const { file, source } of contents) {
      for (const check of forbidden) {
        expect(
          source,
          `${file} must not contain a ${check.label} path`,
        ).not.toMatch(check.pattern);
      }
    }
  });

  it("keeps curated examples minimized and non-identifying", async () => {
    const fixture = await read("src/data/fixtures.ts");
    expect(fixture).toContain('origin: "fictional_fixture"');
    expect(fixture).toContain('origin: "owner_authorized_syllabus"');
    expect(fixture).toContain("FICTIONAL DEMONSTRATION DATA");
    expect(fixture).toContain("OWNER-AUTHORIZED SYLLABUS EXCERPTS");
    expect(fixture).not.toMatch(/https?:\/\//i);
    expect(fixture).not.toMatch(/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i);
    expect(fixture).not.toMatch(
      /\b(?:\+?1[-.\s]?)?(?:\(\d{3}\)|\d{3})[-.\s]\d{3}[-.\s]\d{4}\b/,
    );
    expect(fixture).not.toMatch(
      /\bOffice(?:\s+(?:Location|Room))?\s*[:#]?\s*[A-Z]?\d{3,5}\b/i,
    );
  });

  it("uses a restrictive static-only Content Security Policy", async () => {
    const html = await read("index.html");
    const csp = html.match(
      /http-equiv="Content-Security-Policy"\s+content="([^"]+)"/,
    )?.[1];
    expect(csp, "index.html must declare a CSP meta policy").toBeDefined();

    if (!csp) throw new Error("index.html must declare a CSP meta policy");
    const directives = new Map<string, string[]>(
      csp
        .split(";")
        .map((part: string) => part.trim().split(/\s+/))
        .filter((part: string[]) => Boolean(part[0]))
        .map((part: string[]) => [part[0]!, part.slice(1)]),
    );
    expect(directives.get("default-src")).toEqual(["'none'"]);
    expect(directives.get("script-src")).toEqual(["'self'"]);
    expect(directives.get("style-src")).toEqual(["'self'"]);
    expect(directives.get("connect-src")).toEqual(["'none'"]);
    expect(directives.get("object-src")).toEqual(["'none'"]);
    expect(directives.get("base-uri")).toEqual(["'none'"]);
    expect(directives.get("form-action")).toEqual(["'none'"]);
    expect(directives.get("img-src")).toEqual(["'self'", "data:"]);
  });

  it("keeps the manifest truthful, relative, and browser-only", async () => {
    const manifest = JSON.parse(
      await read("public/manifest.webmanifest"),
    ) as Record<string, unknown>;
    expect(manifest.name).toBe("Syllabus Scavenger Hunt Pilot");
    expect(manifest.start_url).toMatch(/^\.\//);
    expect(manifest.display).toBe("browser");
    expect(manifest).not.toHaveProperty("scope");
    expect(manifest).not.toHaveProperty("shortcuts");
    expect(manifest).not.toHaveProperty("share_target");
    expect(manifest).not.toHaveProperty("file_handlers");
  });

  it("preserves the qualified, answer-free printable result contract", async () => {
    const route = await read("src/routes/preview.tsx");
    const printRoute = route.slice(route.indexOf("export function PrintRoute"));
    const warning =
      "NON-AUTHORITATIVE PILOT RESULT — NOT SERVER VERIFIED — NOT PROOF OF IDENTITY OR COMPLETION";

    expect(route).toContain(`const RESULT_WARNING =\n  "${warning}"`);
    expect(printRoute.match(/\{RESULT_WARNING\}/g)).toHaveLength(2);
    for (const label of [
      "Syllabus Scavenger Hunt pilot summary",
      "Activity",
      "Fictional course",
      "Non-identifying handle",
      "Local preview version",
      "Completion time",
      "Game points",
      "Required mastery percentage",
      "First-attempt accuracy",
      "Completion status",
      "Mission summary",
    ]) {
      expect(printRoute).toContain(label);
    }
    expect(printRoute).toContain("window.print()");
    expect(printRoute).toContain("Print pilot summary");
    expect(printRoute).not.toMatch(
      /acceptedAnswers|responseHistory|verification\s*(?:code|token)|QR code|LMS submission/i,
    );
  });

  it("keeps print output monochrome, unclipped, and free of controls", async () => {
    const css = await read("src/styles.css");
    const print = css.slice(css.indexOf("@media print"));
    expect(print).toContain("background: #fff !important");
    expect(print).toContain("color: #000 !important");
    expect(print).toMatch(/\.no-print[\s\S]*display:\s*none\s*!important/);
    expect(print).toMatch(
      /\.print-warning[\s\S]*display:\s*block[\s\S]*break-inside:\s*avoid/,
    );
    expect(print).toMatch(/\.summary div[\s\S]*break-inside:\s*avoid/);
    expect(print).not.toMatch(/overflow:\s*hidden/);
  });

  it("maintains AA contrast for critical literal text/background pairs", async () => {
    const css = await read("src/styles.css");
    const pairs = [
      { selector: ":root", foreground: "color", background: "background" },
      { selector: "button", foreground: "color", background: "background" },
      {
        selector: ".secondary",
        foreground: "color",
        background: "background",
      },
      {
        selector: ".notice.warning",
        foreground: "color",
        background: "background",
      },
      {
        selector: ".notice.success",
        foreground: "color",
        background: "background",
      },
      {
        selector: ".print-warning",
        foreground: "color",
        background: "background",
      },
      {
        selector: ".theme-night",
        foreground: "color",
        background: "background",
      },
      {
        selector: ".theme-night .notice.warning",
        foreground: "color",
        background: "background",
      },
      {
        selector: ".theme-night .notice.success",
        foreground: "color",
        background: "background",
      },
      {
        selector: ".theme-night .error-summary",
        foreground: "color",
        background: "background",
      },
      {
        selector: ".theme-night .source-panel",
        foreground: "color",
        background: "background",
      },
    ];

    for (const pair of pairs) {
      const rule = cssRuleWithProperties(css, pair.selector, [
        pair.foreground,
        pair.background,
      ]);
      const foreground = declaration(rule, pair.foreground);
      const background = declaration(rule, pair.background);
      expect(
        contrast(foreground, background),
        `${pair.selector}: ${foreground} on ${background}`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("keeps the static 320px reflow baseline in the stylesheet", async () => {
    const css = await read("src/styles.css");
    expect(cssRule(css, "body")).toMatch(/\bmin-width:\s*320px\b/);
    expect(cssRule(css, ".page")).toMatch(
      /width:\s*min\(100%\s*-\s*2rem,\s*900px\)/,
    );
    expect(css).toMatch(
      /@media\s*\(max-width:\s*480px\)[\s\S]*\.actions > \*,[\s\S]*width:\s*100%/,
    );
    expect(cssRule(css, ".form-grid")).toMatch(
      /minmax\(min\(280px,\s*100%\),\s*1fr\)/,
    );
  });
});
