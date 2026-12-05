// Installs exactly the stack skills pinned in skills-lock.json into .agents/skills/<name>/
// and links each one into .claude/skills/<name>. No dependency.
//
// Each lock entry pins a GitHub repository (`source`), a full commit SHA, the skill's folder
// (`path`), its licence, and the sha256 of every file. A file is downloaded from
// raw.githubusercontent.com at that commit and written only when its hash matches; any
// mismatch stops the sync. The network is used only for a skill that is missing or whose
// files differ from the lock. A skill no longer in the lock is removed. Nothing is written
// outside the repository.
import { createHash } from "node:crypto";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  renameSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(root, ".agents", "skills");
const linksDir = join(root, ".claude", "skills");
const lock = JSON.parse(readFileSync(join(root, "skills-lock.json"), "utf-8"));

const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex");
const isSafeRelative = (p) =>
  typeof p === "string" &&
  p.length > 0 &&
  !p.startsWith("/") &&
  !p.split("/").some((part) => part === ".." || part === "");

function validate(name, entry) {
  if (!/^[a-z0-9-]+$/.test(name)) return "invalid skill name";
  if (!/^[\w.-]+\/[\w.-]+$/.test(entry.source ?? "")) return "invalid source";
  if (!/^[0-9a-f]{40}$/.test(entry.commit ?? "")) {
    return "commit is not a full SHA";
  }
  if (!isSafeRelative(entry.path)) return "invalid path";
  if (!entry.license) return "no license";
  const files = Object.entries(entry.files ?? {});
  if (files.length === 0) return "no files";
  for (const [file, hash] of files) {
    if (!isSafeRelative(file)) return `invalid file ${file}`;
    if (!/^[0-9a-f]{64}$/.test(hash)) return `invalid hash for ${file}`;
  }
  return null;
}

function listFiles(dir, base = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = join(dir, e.name);
    return e.isDirectory() ? listFiles(full, base) : [relative(base, full)];
  });
}

function isInstalled(dir, entry) {
  if (!existsSync(dir)) return false;
  const expected = Object.keys(entry.files).sort();
  const actual = listFiles(dir).sort();
  if (expected.join("\n") !== actual.join("\n")) return false;
  return expected.every(
    (file) => sha256(readFileSync(join(dir, file))) === entry.files[file],
  );
}

async function download(name, entry) {
  const contents = new Map();
  for (const [file, hash] of Object.entries(entry.files)) {
    const url = `https://raw.githubusercontent.com/${entry.source}/${entry.commit}/${entry.path}/${file}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    if (sha256(buffer) !== hash) throw new Error(`${file}: sha256 mismatch`);
    contents.set(file, buffer);
  }
  const staging = join(skillsDir, `.${name}.staging`);
  rmSync(staging, { recursive: true, force: true });
  for (const [file, buffer] of contents) {
    mkdirSync(dirname(join(staging, file)), { recursive: true });
    writeFileSync(join(staging, file), buffer);
  }
  rmSync(join(skillsDir, name), { recursive: true, force: true });
  renameSync(staging, join(skillsDir, name));
}

function isSymlink(path) {
  try {
    return lstatSync(path).isSymbolicLink();
  } catch {
    return false;
  }
}

function link(name) {
  const linkPath = join(linksDir, name);
  const target = relative(linksDir, join(skillsDir, name));
  if (isSymlink(linkPath) && readlinkSync(linkPath) === target) return;
  rmSync(linkPath, { recursive: true, force: true });
  symlinkSync(target, linkPath);
}

mkdirSync(skillsDir, { recursive: true });
mkdirSync(linksDir, { recursive: true });

let failed = 0;
for (const [name, entry] of Object.entries(lock.skills)) {
  const problem = validate(name, entry);
  if (problem) {
    console.error(`✗ ${name}: skills-lock.json: ${problem}`);
    failed += 1;
    continue;
  }
  try {
    const verified = isInstalled(join(skillsDir, name), entry);
    if (!verified) await download(name, entry);
    link(name);
    const pin = `${entry.source}@${entry.commit.slice(0, 7)}, ${entry.license}`;
    console.log(`✓ ${name} (${verified ? "verified" : "installed"}, ${pin})`);
  } catch (error) {
    console.error(`✗ ${name}: ${error.message}`);
    failed += 1;
  }
}

for (const entry of readdirSync(skillsDir, { withFileTypes: true })) {
  if (Object.hasOwn(lock.skills, entry.name)) continue;
  rmSync(join(skillsDir, entry.name), { recursive: true, force: true });
  if (isSymlink(join(linksDir, entry.name))) rmSync(join(linksDir, entry.name));
  console.log(`- ${entry.name} (removed: not in skills-lock.json)`);
}

if (failed > 0) {
  console.error(`sync-stack-skills: ${failed} skill(s) failed.`);
  process.exit(1);
}
