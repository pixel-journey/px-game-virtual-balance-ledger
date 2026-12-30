#include <eosio/eosio.hpp>
#include <string>

using namespace eosio;

/**
 * Educational Soulbound / Non-Transferable Virtual Game Points Ledger for WAX / Antelope.
 *
 * IMPORTANT:
 * - This is NOT a token contract and carries NO monetary value.
 * - Peer-to-peer transfers are intentionally absent (cannot be transferred or traded).
 * - Tracks current points balance alongside monotonic lifetime_earned and lifetime_spent counters.
 * - RAM hygiene: user or contract can erase a zero-balance row via close().
 *
 * Educational example — not deployed on mainnet and not audited.
 */
CONTRACT px_virtual_ledger : public contract {
public:
    using contract::contract;

    static constexpr uint64_t MAX_POINTS = 1000000000000ULL;

    struct [[eosio::table]] player_points {
        name player;
        uint64_t balance = 0;
        uint64_t lifetime_earned = 0;
        uint64_t lifetime_spent = 0;

        uint64_t primary_key() const { return player.value; }
    };

    using points_table = multi_index<"points"_n, player_points>;

    // Player opens their own points row (paying RAM) before earning.
    [[eosio::action]]
    void open(const name& player) {
        require_auth(player);
        points_table tbl(get_self(), get_self().value);
        if (tbl.find(player.value) == tbl.end()) {
            tbl.emplace(player, [&](auto& r) {
                r.player = player;
                r.balance = 0;
                r.lifetime_earned = 0;
                r.lifetime_spent = 0;
            });
        }
    }

    // Game server / contract grants non-transferable in-game points.
    [[eosio::action]]
    void earn(const name& player, uint64_t amount, const std::string& reason) {
        require_auth(get_self());
        check(is_account(player), "player account does not exist");
        check(amount > 0, "amount must be positive");
        check(reason.size() <= 128, "reason too long");

        points_table tbl(get_self(), get_self().value);
        auto it = tbl.find(player.value);
        check(it != tbl.end(), "player must call open() first");
        check(it->balance <= MAX_POINTS - amount, "balance exceeds MAX_POINTS");
        check(it->lifetime_earned <= UINT64_MAX - amount, "lifetime_earned overflow");

        tbl.modify(it, same_payer, [&](auto& r) {
            r.balance += amount;
            r.lifetime_earned += amount;
        });
    }

    // Player spends non-transferable points on in-game actions/items (no peer transfer exists).
    [[eosio::action]]
    void spend(const name& player, uint64_t amount, const std::string& reason) {
        require_auth(player);
        check(amount > 0, "amount must be positive");
        check(reason.size() <= 128, "reason too long");

        points_table tbl(get_self(), get_self().value);
        auto it = tbl.find(player.value);
        check(it != tbl.end(), "player row not found");
        check(it->balance >= amount, "insufficient points");
        check(it->lifetime_spent <= UINT64_MAX - amount, "lifetime_spent overflow");

        tbl.modify(it, same_payer, [&](auto& r) {
            r.balance -= amount;
            r.lifetime_spent += amount;
        });
    }

    // Reclaim RAM once balance is zero.
    [[eosio::action]]
    void close(const name& player) {
        require_auth(player);
        points_table tbl(get_self(), get_self().value);
        auto it = tbl.find(player.value);
        check(it != tbl.end(), "player row not found");
        check(it->balance == 0, "cannot close non-zero points balance");
        tbl.erase(it);
    }
};
