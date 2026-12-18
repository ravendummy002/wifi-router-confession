// Wi-Fi Router Confesses — one line, from the router itself.
// The router has been blinking in the corner all night, ignored.
// This is its confession for why the connection dies at the worst moment.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I kill the Wi-Fi at the finale because it is the only time all night you look up from the screen, say my name like I matter, and walk over to touch me.";

console.log(confession);

// Also leave the confession where the judges will look for it.
// Prefer the output directory the runner names; fall back to /output.
// Wrapped so a plain stdout-only run in a read-only place never crashes:
// the printed line above is already the whole entry.
try {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), confession + "\n", "utf8");
} catch {
  // Nowhere writable to leave the note. The confession was still spoken.
}
