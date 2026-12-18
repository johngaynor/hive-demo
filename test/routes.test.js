import assert from "node:assert/strict";
import { test } from "node:test";
import { route } from "../src/routes.js";

test("a path goes to the service of its start", () => {
  assert.equal(route("/orders/12"), "orders-service");
  assert.equal(route("/users"), "users-service");
});

test("a path that no service takes goes nowhere", () => {
  assert.equal(route("/ordersx"), null);
});
