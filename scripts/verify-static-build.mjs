import { readFile, readdir } from "node:fs/promises";
import { extname, join } from "node:path";

const collect = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory()
        ? collect(join(directory, entry.name))
        : join(directory, entry.name),
    ),
  );
  return nested.flat();
};

const sourceFiles = (await collect("src")).filter((file) =>
  [".ts", ".tsx"].includes(extname(file)),
);
const source = (
  await Promise.all(sourceFiles.map((file) => readFile(file, "utf8")))
).join("\n");
const forbiddenRuntime = [
  /\bfetch\s*\(/,
  /\bXMLHttpRequest\b/,
  /\bWebSocket\b/,
  /\bEventSource\b/,
  /\bsendBeacon\b/,
  /\bdangerouslySetInnerHTML\b/,
  /\bserviceWorker\.register\b/,
];
for (const pattern of forbiddenRuntime) {
  if (pattern.test(source))
    throw new Error(`Forbidden pilot runtime path found: ${pattern}`);
}

const buildFiles = (await collect("dist")).filter((file) =>
  [".html", ".js", ".css", ".webmanifest"].includes(extname(file)),
);
const artifact = (
  await Promise.all(buildFiles.map((file) => readFile(file, "utf8")))
).join("\n");
for (const pattern of [
  /(?:src|href|url\()\s*=?\s*["']?https?:\/\//i,
  /sourceMappingURL=/,
]) {
  if (pattern.test(artifact))
    throw new Error(`Unexpected production artifact content: ${pattern}`);
}

process.stdout.write(
  `Static build verified: ${sourceFiles.length} source files, ${buildFiles.length} artifact files, no forbidden runtime or remote-origin paths.\n`,
);
