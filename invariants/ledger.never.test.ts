import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { earn, isNeverEarned, isZeroBalance, openAccount } from "./ledger.ts";

describe("isNeverEarned", () => {
  it("is true until earn runs", () => {
    const fresh = openAccount("alice");
    assert.equal(isNeverEarned(fresh), true);
    assert.equal(isZeroBalance(fresh), true);
    const after = earn(fresh, 10n, 1, "game", "game");
    assert.equal(isNeverEarned(after), false);
  });
});
