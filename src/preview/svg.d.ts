// Icons are bundled as text by esbuild (scripts/build-preview.ts).
declare module "*.svg" {
  const svg: string;
  export default svg;
}
