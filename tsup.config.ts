import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "components/index": "src/components/index.ts",
    "lib/index": "src/lib/index.ts",
    "types/index": "src/types/index.ts",
    "hooks/index": "src/hooks/index.ts",
    "contexts/index": "src/contexts/index.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: [
    "react",
    "react-dom",
    "next",
    "next-themes",
    "@heroui/react",
    "@heroicons/react",
    "ag-grid-community",
    "ag-grid-react",
    ],
  treeshake: true,
});
