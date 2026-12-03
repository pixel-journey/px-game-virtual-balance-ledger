import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { earn, netLifetime, openAccount, spend } from "./ledger.ts";

describe("netLifetime", () => {
  it("matches balance after earn 100 and spend 40", () => {
    let a = openAccount("alice");
    a = earn(a, 100n, 1, "game", "game");
    a = spend(a, 40n, "alice");
    assert.equal(netLifetime(a), 60n);
    assert.equal(a.balance, 60n);
    assert.equal(a.lifetimeEarned, 100n);
    assert.equal(a.lifetimeSpent, 40n);
  });
});
