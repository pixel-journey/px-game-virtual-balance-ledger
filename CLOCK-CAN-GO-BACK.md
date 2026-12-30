# The earn clock can go backwards. A zero balance can still have been earned.

`lastEarnTs` stores the timestamp of the latest `earn` call. It does not store the maximum.

| Call | Balance | `lastEarnTs` |
| --- | --- | --- |
| earn `5` at time `10` | `5` | `10` |
| earn `1` at time `9` | `6` | `9` |

The second call is later in the program and earlier on the clock. The stored time moves from `10` to `9`.

Spending all `6` leaves balance `0`. `isZeroBalance` is true. `isNeverEarned` is false, because lifetime earned is `6` and lifetime spent is `6`. A fresh account is also balance `0`, and that one has never earned. The two zeros are not the same account.

This file does not transfer points to another player.
