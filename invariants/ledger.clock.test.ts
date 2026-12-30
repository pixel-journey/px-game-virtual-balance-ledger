import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  earn,
  isBalanced,
  isInTheBlack,
  isNeverEarned,
  isZeroBalance,
  openAccount,
  spend,
} from "./ledger.ts";

describe("the clock can go backwards, and a spent-out balance was still earned", () => {
  it("keeps the later call's timestamp even when that timestamp is smaller", () => {
    let acct = openAccount("alice");
    acct = earn(acct, 5n, 10, "game", "game");
    acct = earn(acct, 1n, 9, "game", "game");
    assert.equal(acct.lastEarnTs, 9);
    assert.equal(acct.balance, 6n);

    acct = spend(acct, 6n, "alice");
    assert.equal(isZeroBalance(acct), true);
    assert.equal(isNeverEarned(acct), false);
    assert.equal(isInTheBlack(acct), false);
    assert.equal(isBalanced(acct), true);
    assert.equal(acct.lifetimeEarned, 6n);
    assert.equal(acct.lifetimeSpent, 6n);
  });
});
