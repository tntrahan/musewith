// The preview frame's runtime (src/editor/frame/main.ts), bundled into one script string.
// scripts/build-preview.ts hands it to the page bundle as __MW_FRAME__, and
// src/test/preview.test.ts parses it.
import { build } from "esbuild";

export async function buildFrame(): Promise<string> {
  const r = await build({
    entryPoints: ["src/editor/frame/main.ts"],
    bundle: true,
    minify: true,
    format: "iife",
    target: "es2020",
    write: false,
    logLevel: "warning",
  });
  return r.outputFiles[0]!.text;
}
