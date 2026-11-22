# AI handoff — virtual balance ledger

## Agent tooling

```bash
git clone https://github.com/wharfkit/skill.git ~/.claude/skills/wharfkit
```

| Source | Role |
| --- | --- |
| [eosio.token](https://github.com/eosio/eosio.contracts) | What a transferable token looks like — this lab is the opposite |
| [token ledger](https://github.com/pixel-journey/px-token-balance-ledger) | Peer transfer allowed |
| [masterchef](https://github.com/pixel-journey/px-stake-nft-custodial-masterchef) | Emission index, not points |

## Non-negotiables

1. Peer transfer **always** throws.
2. `spend` reduces spendable balance and does **not** reduce `lifetimeEarned`.
3. Overflow cap is `2^62 - 1`.
4. A marketplace listing of these points is a **different product**.
5. This is not PXJ and not a token supply book. **PXJ precision is always 8** when a real token is involved elsewhere.
6. Non-transferable points pattern ports; the game account and point name are local.

## Prompt seeds

- "Peer transfer of virtual points — what throws?"
- "Spend 10 — does lifetimeEarned change?"
- "Contrast with token ledger where peer transfer is allowed and sum === supply."
- "Refuse treating points as listable FT without a new product."

## Do not

- Allow peer transfer.
- Decrement lifetimeEarned on spend.
- Claim these points are PXJ.
