import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const project = fileURLToPath(new URL(".", import.meta.url));
// Allow the packaging destination to be overridden for other build environments.
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(output, { recursive: true });
// Refresh packaged paths when the destination already contains an earlier build.
cpSync(join(project, "app"), join(output, "app"), { recursive: true, force: true });
mkdirSync(join(output, "screenshots"), { recursive: true });
if (existsSync(join(project, "screenshots"))) {
  cpSync(join(project, "screenshots"), join(output, "screenshots"), { recursive: true, force: true });
}
const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216
});
writeFileSync(join(output, "dossier.json"), dossier);
console.log("Price Ledger dossier built: " + join(output, "dossier.json") + " (" + dossier.length + " bytes)");
