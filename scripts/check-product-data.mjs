import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const source = readFileSync("src/app/data/koyashProducts.ts", "utf8");
const match = source.match(/export const koyashProducts: KoyashProduct\[\] = ([\s\S]*);\s*$/);

assert.ok(match, "koyashProducts export should contain a parseable JSON catalogue");

const products = JSON.parse(match[1]);
const ids = new Set();

assert.equal(products.length, 69, "customer catalogue should contain 69 products");

for (const product of products) {
  assert.ok(product.id, "product should have id");
  assert.ok(!ids.has(product.id), `duplicate product id: ${product.id}`);
  ids.add(product.id);

  assert.ok(product.name, `${product.id} should have name`);
  assert.ok(product.brand, `${product.id} should have brand`);
  assert.ok(Number.isInteger(product.priceRub) && product.priceRub > 0, `${product.id} should have positive priceRub`);
  assert.ok(["low", "medium", "high"].includes(product.segment), `${product.id} should have normalized budget segment`);
  assert.ok(product.category, `${product.id} should have category`);
  assert.ok(Array.isArray(product.issues), `${product.id} should have issues array`);

  if (product.link) {
    assert.ok(
      /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}/i.test(product.link),
      `${product.id} link should look like a URL`,
    );
  }
}

console.log(`check-product-data.mjs passed for ${products.length} products`);
