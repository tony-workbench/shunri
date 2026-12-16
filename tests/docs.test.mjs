import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(join(root, file), "utf8");
const docs = ["README.md", "AGENTS.md", "assets/SOURCES.md", ...readdirSync(join(root, "docs")).filter((f) => f.endsWith(".md")).map((f) => `docs/${f}`)];
const code = ["", "scripts"].flatMap((dir) => readdirSync(join(root, dir)).filter((f) => /\.m?js$/.test(f) && f !== "eslint.config.mjs").map((f) => join(dir, f)));

test("every file the docs link to or name exists", () => {
  for (const doc of docs) {
    const text = read(doc);
    for (const [, target] of text.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g))
      if (!/^(https?:|mailto:)/.test(target)) assert.ok(existsSync(join(root, dirname(doc), target)), `${doc} links to ${target}`);
    for (const [, name] of text.matchAll(/`((?:scripts|docs|assets|tests)\/[\w./-]+\.\w+)`/g))
      assert.ok(existsSync(join(root, name)), `${doc} names ${name}`);
  }
});

test("every setting the code reads is documented, and .env.example holds no other and no value that is a secret", () => {
  const used = new Set(code.flatMap((file) => [...read(file).matchAll(/\benv\.([A-Z][A-Z0-9_]+)/g)].map((m) => m[1])));
  assert.ok(used.size > 5);
  const documented = [...docs, ".env.example"].map(read).join("\n");
  for (const name of used) assert.match(documented, new RegExp(`\\b${name}\\b`), `${name} is documented`);
  for (const [, name, value] of read(".env.example").matchAll(/^([A-Z_]+)=(.*)$/gm)) {
    assert.ok(used.has(name), `${name} is read by the code`);
    if (/ID$|SECRET$/.test(name)) assert.equal(value, "", `${name} has no value`);
  }
});

test("the npm commands in the README exist", () => {
  const { scripts } = JSON.parse(read("package.json"));
  for (const [, name] of read("README.md").matchAll(/\bnpm (?:run )?(start|test|preview)\b/g)) assert.ok(scripts[name], name);
});
