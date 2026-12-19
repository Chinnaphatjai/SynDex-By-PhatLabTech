import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const dataDir = path.resolve(process.cwd(), "data");
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort();
const requiredFields = [
  "id",
  "command",
  "category",
  "goals",
  "summary",
  "skeleton",
  "pairings",
  "traps",
  "teachingNote",
  "logicExercise"
];

let errors = 0;

for (const file of files) {
  const fullPath = path.join(dataDir, file);
  const code = fs.readFileSync(fullPath, "utf8");
  const sandbox = { window: { SYNDEX_DATA: {} } };
  vm.runInNewContext(code, sandbox, { filename: file });

  const lang = path.basename(file, ".js");
  const list = sandbox.window.SYNDEX_DATA[lang];

  if (!Array.isArray(list)) {
    console.error(`[ERROR] ${file}: window.SYNDEX_DATA.${lang} must be an array`);
    errors++;
    continue;
  }

  const seenIds = new Set();
  list.forEach((item, idx) => {
    const label = `${file}[${idx}] (${item?.id ?? "missing-id"})`;
    for (const field of requiredFields) {
      if (!(field in item)) {
        console.error(`[ERROR] ${label}: missing field "${field}"`);
        errors++;
      }
    }
    if (typeof item.id !== "string" || !item.id.trim()) {
      console.error(`[ERROR] ${label}: invalid id`);
      errors++;
    } else if (seenIds.has(item.id)) {
      console.error(`[ERROR] ${label}: duplicate id "${item.id}"`);
      errors++;
    } else {
      seenIds.add(item.id);
    }
    if (item.logicExercise !== null) {
      const ex = item.logicExercise;
      if (
        !ex ||
        typeof ex !== "object" ||
        !Array.isArray(ex.blocks) ||
        !Array.isArray(ex.correctOrder) ||
        ex.blocks.length === 0 ||
        ex.blocks.length !== ex.correctOrder.length
      ) {
        console.error(`[ERROR] ${label}: invalid logicExercise`);
        errors++;
      }
    }
  });

  console.log(`[OK] ${file}: ${list.length} entries checked`);
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log("All data files passed validation.");
