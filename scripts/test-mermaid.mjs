import mermaid from "mermaid";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("docs");
const files = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.endsWith(".md")) files.push(full);
  }
}
await walk(root);

let diagrams = 0;
const errors = [];
for (const file of files) {
  const source = await readFile(file, "utf8");
  const matches = source.matchAll(/^\s*```mermaid\s*\n([\s\S]*?)^\s*```\s*$/gm);
  for (const match of matches) {
    diagrams += 1;
    try {
      await mermaid.parse(match[1]);
    } catch (error) {
      errors.push(`${path.relative(process.cwd(), file)}: ${error.message}`);
    }
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Mermaid syntax checks passed: ${diagrams} diagrams across ${files.length} Markdown pages.`);
