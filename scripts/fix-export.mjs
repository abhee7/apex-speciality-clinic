// Works around a Next.js static export bug on Windows. Prefetch files are written as
//   about/__next.about/__PAGE__.txt   but the browser requests
//   about/__next.about.__PAGE__.txt
// Runs after every build and does nothing where the names are already correct.
import { readdir, rename, rm } from "node:fs/promises";
import { join } from "node:path";

let moved = 0;

async function flatten(dir, prefix, target) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) await flatten(join(dir, entry.name), name, target);
    else {
      await rename(join(dir, entry.name), join(target, name));
      moved++;
    }
  }
}

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const path = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      await flatten(path, entry.name, dir);
      await rm(path, { recursive: true });
    } else await walk(path);
  }
}

await walk("out");
if (moved) console.log(`Renamed ${moved} prefetch files for static hosting.`);
