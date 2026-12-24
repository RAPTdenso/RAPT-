import { copyFile, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const generatedPages = path.join(root, ".astro-generated", "pages");
const publicDirectory = path.join(root, ".astro-public");
const ignoredEntries = new Set([
  ".git",
  ".github",
  ".astro",
  ".astro-generated",
  ".astro-public",
  "dist",
  "node_modules",
  "scripts",
  "src",
]);
const ignoredRootFiles = new Set([
  ".gitignore",
  "README.md",
  "astro.config.mjs",
  "package-lock.json",
  "package.json",
]);

await rm(path.join(root, ".astro-generated"), { recursive: true, force: true });
await rm(publicDirectory, { recursive: true, force: true });
await mkdir(generatedPages, { recursive: true });
await mkdir(publicDirectory, { recursive: true });

async function copySiteFiles(directory, relativeDirectory = "") {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    if (ignoredEntries.has(entry.name)) {
      continue;
    }

    if (!relativeDirectory && ignoredRootFiles.has(entry.name)) {
      continue;
    }

    const sourcePath = path.join(directory, entry.name);
    const relativePath = path.join(relativeDirectory, entry.name);

    if (entry.isDirectory()) {
      await copySiteFiles(sourcePath, relativePath);
      continue;
    }

    if (!entry.isFile()) {
      continue;
    }

    const normalizedPath = relativePath.split(path.sep).join("/");
    if (
      normalizedPath === "pages/infomation/blog.html" ||
      (normalizedPath.startsWith("pages/blog_pages/") &&
        entry.name.toLowerCase().endsWith(".html"))
    ) {
      continue;
    }

    const destinationDirectory = entry.name.toLowerCase().endsWith(".html")
      ? generatedPages
      : publicDirectory;
    const destinationPath = path.join(destinationDirectory, relativePath);

    await mkdir(path.dirname(destinationPath), { recursive: true });
    await copyFile(sourcePath, destinationPath);
  }
}

async function copyAstroSource(directory, relativeDirectory = "") {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const sourcePath = path.join(directory, entry.name);
    const relativePath = path.join(relativeDirectory, entry.name);

    if (entry.isDirectory()) {
      await copyAstroSource(sourcePath, relativePath);
      continue;
    }

    if (!entry.isFile()) {
      continue;
    }

    const destinationPath = path.join(root, ".astro-generated", relativePath);
    await mkdir(path.dirname(destinationPath), { recursive: true });
    await copyFile(sourcePath, destinationPath);
  }
}

await copySiteFiles(root);
await copyAstroSource(path.join(root, "src"));
await writeFile(path.join(publicDirectory, ".nojekyll"), "");
