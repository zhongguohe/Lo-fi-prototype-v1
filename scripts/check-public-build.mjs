// Fail deployment if retired account or device simulations reappear in public output.
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const dist = process.argv[2] ?? "dist";
const forbidden = [
  ["retired account routes", /\/account(?:\/|["'#?])/i],
  ["credential fields", /type\s*[:=]\s*["'](?:email|password)["']/i],
  ["mock account, credential or sync UI", /demo-password|demo-new-password|sign in to demo|demo account|mock-email|signout-review|password-visibility|create demo profile|sync scenarios|demo reset email preview|preview reset email|preview password reset/i],
  ["simulated device connection", /demo device (?:connection|connected)/i],
];

async function* filesIn(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* filesIn(path);
    else if (/\.(?:html|m?js|css|map)$/i.test(path)) yield path;
  }
}

let checked = 0;
for await (const path of filesIn(dist)) {
  const content = await readFile(path, "utf8");
  checked++;
  for (const [reason, pattern] of forbidden) {
    if (pattern.test(content)) {
      console.error(`Unsafe demo artifact: ${relative(dist, path)} contains ${reason}.`);
      process.exitCode = 1;
    }
  }
}
if (!checked) {
  console.error("No public build files were found.");
  process.exitCode = 1;
}
if (!process.exitCode)
  console.log(`Checked ${checked} public files for retired account and device UI.`);
