import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const resourcesDir = path.join(root, "public", "resources");
const dataFile = path.join(root, "data", "resources.ts");

if (!fs.existsSync(dataFile)) {
  console.error("Missing data/resources.ts");
  process.exit(1);
}

const source = fs.readFileSync(dataFile, "utf8");
const diskFiles = new Set(
  fs.existsSync(resourcesDir)
    ? fs.readdirSync(resourcesDir).filter((f) => f.toLowerCase().endsWith(".pdf"))
    : []
);

// Extract each object block with fileName and available flags
const entryRegex =
  /fileName:\s*"([^"]+)"[\s\S]*?available:\s*(true|false)/g;

const configuredFiles = new Set();
const errors = [];
const pending = [];

let match;
while ((match = entryRegex.exec(source)) !== null) {
  const [, fileName, availableStr] = match;
  const isAvailable = availableStr === "true";
  configuredFiles.add(fileName);

  const existsOnDisk = diskFiles.has(fileName);
  if (isAvailable && !existsOnDisk) {
    errors.push(
      `ERROR: "${fileName}" is marked available: true, but is missing from public/resources/`
    );
  } else if (!isAvailable && existsOnDisk) {
    errors.push(
      `ERROR: "${fileName}" exists in public/resources/ — set available: true in data/resources.ts`
    );
  } else if (!isAvailable && !existsOnDisk) {
    pending.push(fileName);
  }
}

const untracked = [...diskFiles].filter((file) => !configuredFiles.has(file));

console.log(`PDF files on disk: ${diskFiles.size}`);
console.log(`Entries checked in data/resources.ts: ${configuredFiles.size}`);

if (pending.length > 0) {
  console.log(`\nMarked unavailable (awaiting upload): ${pending.length}`);
  for (const file of pending) {
    console.log(`  - ${file}`);
  }
}

if (untracked.length > 0) {
  console.log(
    `\nWARNING: PDFs found in public/resources/ not yet listed in data/resources.ts:`
  );
  for (const file of untracked) {
    console.log(`  - ${file}`);
  }
}

if (errors.length > 0) {
  console.error("");
  for (const err of errors) {
    console.error(err);
  }
  process.exit(1);
}

console.log("\nResource check passed — no broken PDF links found.");
