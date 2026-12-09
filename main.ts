// Entry for the make.fun bounty "Four Words, One Room: The Line You Said
// Out Loud". The entry is four words long; the program writes them to
// entry.txt in MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Who shrunk the room?";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
