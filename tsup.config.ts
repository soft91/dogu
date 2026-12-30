import { defineConfig } from "tsup";

export default defineConfig({
  // 새 카테고리를 추가하면 package.json의 exports에도 등록해야 합니다.
  entry: ["src/index.ts", "src/*/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  treeshake: true,
  target: "es2020",
  outDir: "dist",
});
