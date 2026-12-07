import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isZeroBalance, openAccount } from "./ledger.ts";

describe("isZeroBalance", () => {
  it("is true on a fresh account", () => {
    const acct = openAccount("alice");
    assert.equal(isZeroBalance(acct), true);
    assert.equal(acct.balance, 0n);
  });
});
