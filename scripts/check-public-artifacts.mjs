import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Exact, reviewed public documentation assets only. Never add directory globs.
const DOCS_ASSET_ALLOWLIST = new Set([]);
const MEDIA_EXTENSION = /\.(png|jpe?g|gif|webp|mp4|webm|mov|har)$/i;

export function forbiddenArtifacts(paths, allowlist = DOCS_ASSET_ALLOWLIST) {
  for (const path of allowlist) {
    const parts = path.split("/");
    if (
      !path.startsWith("docs/assets/") ||
      parts.some((part) => !part || part === "." || part === "..") ||
      /[\\*?\[\]]/.test(path)
    ) {
      throw new Error("Allowlist entries must be exact paths under docs/assets/");
    }
  }

  return paths.filter((path) => {
    const directories = path.toLowerCase().split("/").slice(0, -1);
    if (
      directories.some(
        (part) => part === "proof" || part.startsWith("proof-") || part.startsWith("report")
      )
    ) {
      return true;
    }
    return MEDIA_EXTENSION.test(path) && !allowlist.has(path);
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  // Inspect all tracked paths, not just additions: renames and force-adds are covered.
  // NUL delimiters preserve spaces, newlines and other unusual Git filenames.
  const paths = execFileSync("git", ["ls-files", "--cached", "-z"], {
    encoding: "utf8"
  })
    .split("\0")
    .filter(Boolean);
  const forbidden = forbiddenArtifacts(paths);
  if (forbidden.length) {
    console.error("Public artifact policy rejected tracked paths:");
    for (const path of forbidden) console.error(JSON.stringify(path));
    process.exitCode = 1;
  } else {
    console.log(`Public artifact policy passed (${paths.length} tracked files).`);
  }
}
