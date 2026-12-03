import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const posts = [
  "https://x.com/BasedMolang/status/0000000000000000001",
  "https://x.com/BasedMolang/status/0000000000000000002",
  "https://x.com/BasedMolang/status/0000000000000000003",
  "https://x.com/BasedMolang/status/0000000000000000004",
];

const payload: string = JSON.stringify({ posts });

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), payload);
