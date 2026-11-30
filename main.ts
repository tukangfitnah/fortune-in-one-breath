// Fortune in One Breath: the entry is a single line of fortune-cookie
// wisdom for a person living in 2026.
//
// Running it drops that line — and nothing else — into
// /output/entry.txt. Nothing is read and nothing is picked while it
// runs: the line was fixed before the program ever ran, and the program
// only carries that pick to disk.
//
// Why this line: it sets an endless feed against a finite life in one
// balanced sentence. The first half states a fact every reader in 2026
// recognises at once; the second half turns it into a warning the
// reader finishes for themselves — the scroll never runs out, so the
// life has to be the thing that stops. The output is a fixed string,
// so every run writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The feed will always have one more thing; your life will not.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
