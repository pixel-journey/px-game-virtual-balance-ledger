# Virtual game balance (no peer transfer)

Educational earn/spend points ledger. Transfer always throws. Lifetime earned and spent are counters, not a second balance.

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Beginner → masterclass |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Earn/spend tables |
| [TIPS.md](TIPS.md) | Hard error vs hidden button |
| [SECURITY.md](SECURITY.md) | String minter gap |
| [SOURCES.md](SOURCES.md) | Contrast with eosio.token |

An earn at time `10` followed by an earn at time `9` leaves `lastEarnTs` at `9`. Spending the balance back to `0` does not make the account never-earned. [CLOCK-CAN-GO-BACK.md](CLOCK-CAN-GO-BACK.md).

```bash
npm test
```

MIT — Pixel Journey


## C++ Smart Contract (`contracts/src/px_virtual_ledger.cpp`)

This repository now includes a compiling Antelope / WAX C++17 contract (`px_virtual_ledger`) built deterministically in CI via `waxteam/cdt:v5.0.3wax02-v4.1.0`.

- **Status**: Educational example — not deployed on WAX mainnet and not audited.
- **Not a token / no monetary value**: This soulbound ledger tracks non-transferable in-game points only. It intentionally omits any `transfer` action, does not implement `eosio.token`, and implies **zero monetary value**.
- **Invariants**: `balance == lifetime_earned - lifetime_spent` holds at every state transition; `open` lets the player pay their own RAM, and `close` reclaims RAM at zero balance.

### Read More

- [WAX Developer Docs — Smart Contracts](https://docs.wax.io/build/dapp-development/smart-contract-quickstart/)
- [Antelope Multi-Index Tables](https://docs.antelope.io/)
