// Finds each docs source's directory (sources.json beside this file): a sibling checkout in development, a pinned clone in
// .sources/ otherwise. It also points node_modules/@misty-ui at the ui source, so the components, their
// styles and the docs built from them are always one checkout.
//
//   DOCS_SOURCES=pinned npm run build   (ignore sibling checkouts)
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, realpathSync, rmSync, symlinkSync, lstatSync, unlinkSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, stdio: "inherit" });
  if (result.status !== 0) throw new Error(`${command} ${args.join(" ")} failed in ${cwd}`);
}

/** The directory of every source, by name. */
export function resolveSources() {
  const { sources } = JSON.parse(readFileSync(join(here, "sources.json"), "utf8"));
  const pinned = process.env.DOCS_SOURCES === "pinned";
  const dirs = {};
  for (const source of sources) {
    const sibling = resolve(root, source.path);
    if (!pinned && existsSync(sibling)) {
      dirs[source.name] = sibling;
      continue;
    }
    const clone = join(root, ".sources", source.name);
    if (!existsSync(clone)) {
      mkdirSync(join(root, ".sources"), { recursive: true });
      run("git", ["clone", "--depth", "1", "--branch", source.ref, source.repo, clone], root);
      if (source.install) run("npm", ["install", "--no-audit", "--no-fund", "--ignore-scripts"], clone);
    }
    dirs[source.name] = clone;
  }
  if (dirs.ui) for (const part of ["desktop", "shared"]) linkUi(join(dirs.ui, part), part);
  return dirs;
}

function linkUi(ui, part) {
  const link = join(root, "node_modules", "@misty-ui", part);
  mkdirSync(dirname(link), { recursive: true });
  try {
    const symbolic = lstatSync(link).isSymbolicLink();
    if (existsSync(link) && realpathSync(link) === realpathSync(ui)) return;
    if (symbolic) unlinkSync(link);
    else rmSync(link, { recursive: true, force: true });
  } catch {
    /* nothing there yet */
  }
  // A junction needs no special rights on Windows; other systems ignore the type.
  symlinkSync(ui, link, "junction");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(resolveSources());
}
