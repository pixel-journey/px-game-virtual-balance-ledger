import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  earn,
  isBalanced,
  isInTheBlack,
  isZeroBalance,
  openAccount,
} from "./ledger.ts";

describe("isInTheBlack", () => {
  it("is false at open and true after earn", () => {
    let acct = openAccount("alice");
    assert.equal(isZeroBalance(acct), true);
    assert.equal(isInTheBlack(acct), false);
    acct = earn(acct, 50n, 1000, "game", "game");
    assert.equal(isInTheBlack(acct), true);
    assert.equal(isBalanced(acct), true);
  });
});
