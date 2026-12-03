import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { earn, isBalanced, netLifetime, openAccount, spend } from "./ledger.ts";

describe("isBalanced", () => {
  it("stays true after earn 100 and spend 40", () => {
    let acct = openAccount("alice");
    acct = earn(acct, 100n, 1, "minter", "minter");
    acct = spend(acct, 40n, "alice");
    assert.equal(netLifetime(acct), 60n);
    assert.equal(acct.balance, 60n);
    assert.equal(isBalanced(acct), true);
  });
});
