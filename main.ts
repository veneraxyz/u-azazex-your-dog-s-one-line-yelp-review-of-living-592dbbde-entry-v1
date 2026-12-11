import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★★★☆ Management guards the couch dent like I'm the sprawling problem, then tucks a blanket over my paws in it nightly — apparently my standards are for sale, so I'm renewing the lease.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
