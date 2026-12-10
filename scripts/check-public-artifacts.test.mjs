import assert from "node:assert/strict";
import { spawnSync, execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { forbiddenArtifacts } from "./check-public-artifacts.mjs";

test("blocks proof and report directories at every depth, regardless of extension", () => {
  const paths = [
    "proof/flags-sdk/REPORT.md",
    "nested/proof/runner.mjs",
    "nested/proof-other/data.json",
    "reports/run.txt",
    "nested/report-2026/index.html",
    "REPORTS/run.txt"
  ];
  assert.deepEqual(forbiddenArtifacts(paths), paths);
  assert.deepEqual(forbiddenArtifacts(["scripts/report.mjs", "docs/proof.md"]), []);
});

test("blocks every media extension, including uppercase and misleading directories", () => {
  for (const extension of ["png", "jpg", "jpeg", "gif", "webp", "mp4", "webm", "mov", "har"]) {
    const paths = [`capture.${extension}`, `docs/assets/capture.${extension.toUpperCase()}`];
    assert.deepEqual(forbiddenArtifacts(paths), paths);
  }
});

test("permits only exact reviewed docs/assets files and never proof/report directories", () => {
  const allowed = "docs/assets/sdk-diagram.png";
  const paths = [allowed, "docs/assets/other.png", "README.md", "packages/sdk/src/index.ts"];
  assert.deepEqual(forbiddenArtifacts(paths, new Set([allowed])), ["docs/assets/other.png"]);
  for (const path of ["docs/assets/proof/run.png", "docs/assets/reports/run.png"]) {
    assert.deepEqual(forbiddenArtifacts([path], new Set([path])), [path]);
  }
  for (const path of ["image.png", "docs/assets/*", "docs/assets/../private.png", "docs/assets/"]) {
    assert.throws(() => forbiddenArtifacts([], new Set([path])), /exact paths/);
  }
});

test("CLI rejects force-added ignored paths and handles unusual filenames safely", () => {
  const directory = mkdtempSync(join(tmpdir(), "flags-artifact-policy-"));
  const script = fileURLToPath(new URL("./check-public-artifacts.mjs", import.meta.url));
  const git = (...args) => execFileSync("git", args, { cwd: directory, stdio: "pipe" });
  const run = () => spawnSync(process.execPath, [script], { cwd: directory, encoding: "utf8" });
  try {
    git("init", "--quiet");
    writeFileSync(join(directory, ".gitignore"), "proof/\n");
    writeFileSync(join(directory, "README.md"), "fixture\n");
    git("add", ".gitignore", "README.md");
    assert.equal(run().status, 0);
    const paths = ["proof/run.txt", "nested/reports/run.txt", "capture with\nnewline.PNG"];
    for (const path of paths) {
      mkdirSync(dirname(join(directory, path)), { recursive: true });
      writeFileSync(join(directory, path), "fixture\n");
      git("add", "--force", "--", path);
    }
    const result = run();
    assert.equal(result.status, 1);
    for (const path of paths) assert.ok(result.stderr.includes(JSON.stringify(path)));
    git("rm", "--cached", "--force", "--", ...paths);
    assert.equal(run().status, 0, "untracked local artifacts must not block source checks");
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
