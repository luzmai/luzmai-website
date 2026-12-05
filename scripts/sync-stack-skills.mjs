// Installs exactly the stack skills named in skills-lock.json into .agents/skills/,
// linked into .claude/skills/. Nothing else is installed.
//
// `npx autoskills` installs what it detects in package.json and adds it to the
// lock, so the lock would follow the stack instead of the other way round. This
// script reuses autoskills' installer (pinned in devDependencies) for the
// download and the hash check of its audited registry, but takes the list from
// the lock. A lock entry whose source or hash is not the registry's stops the
// sync: changing a skill is an edit to skills-lock.json, made on purpose.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { installSkill, loadRegistry } from "autoskills/dist/installer.js";

const projectDir = process.cwd();
const lock = JSON.parse(
  readFileSync(join(projectDir, "skills-lock.json"), "utf-8"),
);
const registry = loadRegistry();
if (!registry) {
  console.error("sync-stack-skills: the autoskills registry is missing.");
  process.exit(2);
}

let failed = 0;
for (const [name, locked] of Object.entries(lock.skills)) {
  const entry = registry.skills[name];
  if (!entry) {
    console.error(`✗ ${name}: not in the autoskills registry`);
    failed += 1;
    continue;
  }
  if (
    entry.source !== locked.source ||
    entry.bundleHash !== locked.computedHash
  ) {
    console.error(
      `✗ ${name}: skills-lock.json does not match the registry (source or hash)`,
    );
    failed += 1;
    continue;
  }
  const result = await installSkill(`${locked.source}/${name}`, [
    "claude-code",
  ]);
  if (result.success) {
    console.log(`✓ ${name}`);
  } else {
    console.error(`✗ ${name}: ${result.output}`);
    failed += 1;
  }
}

if (failed > 0) {
  console.error(`sync-stack-skills: ${failed} skill(s) failed.`);
  process.exit(1);
}
