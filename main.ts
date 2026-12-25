import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY_TEXT =
  "It's 3 PM. You just sipped air out of me twice on camera to look thoughtful. Please refill me. I wasn't fired in a kiln to be a prop.";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
