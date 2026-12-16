import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const catalog = JSON.parse(
  await readFile(new URL("../src/data/hardware-catalog.json", import.meta.url), "utf8")
);

const expected = {
  cpu: 30,
  gpu: 25,
  motherboard: 16,
  ram: 13,
  storage: 15,
  psu: 12,
  case: 15
};

const defaultIds = [
  "cpu-r7-9800x3d",
  "gpu-rtx-5070-ti-16gb",
  "mb-b850-edge",
  "ram-ddr5-32gb-6000",
  "ssd-sn850x-2tb",
  "psu-850w-gold",
  "case-o11-d-evo"
];

const ids = new Set();
let total = 0;

for (const [category, expectedCount] of Object.entries(expected)) {
  const parts = catalog[category];
  assert.ok(Array.isArray(parts), `Missing ${category} collection`);
  assert.equal(parts.length, expectedCount, `Unexpected ${category} count`);

  for (const part of parts) {
    assert.ok(part.id && part.model && part.vendor, `Incomplete ${category} record`);
    assert.ok(!ids.has(part.id), `Duplicate component id: ${part.id}`);
    ids.add(part.id);
  }

  total += parts.length;
}

for (const id of defaultIds) {
  assert.ok(ids.has(id), `Default build component does not exist: ${id}`);
}

assert.ok(catalog._meta?.license, "Catalog is missing its source license metadata");
assert.ok(catalog._meta?.publisher, "Catalog is missing publisher attribution");

console.log(`Catalog validation passed: ${total} curated components across ${Object.keys(expected).length} categories.`);
