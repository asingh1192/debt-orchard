import { test } from "node:test";
import assert from "node:assert/strict";
import { totalPrice } from "../src/s1-unused-var.mjs";
import { orderStatus } from "../src/s2-dead-store.mjs";
import { greet } from "../src/s3-unused-import.mjs";

test("totalPrice sums prices", () => {
  assert.equal(totalPrice([{ price: 10 }, { price: 5 }]), 15);
});
test("orderStatus reflects payment", () => {
  assert.equal(orderStatus({ paid: true }), "paid");
  assert.equal(orderStatus({ paid: false }), "awaiting-payment");
});
test("greet works", () => {
  assert.equal(greet("NightLedger"), "Hello, NightLedger!");
});
