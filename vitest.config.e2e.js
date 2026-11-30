import { defineConfig } from 'vitest/config';
export default defineConfig({
    resolve: { tsconfigPaths: true },
    test: {
        globals: true,
        root: './',
        include: ['**/*.e2e-spec.ts'],
    },
});
export class Wallet {
    id;
    playerId;
    currency;
    balance;
    version = 1;
    constructor(id, playerId, currency, balance) {
        this.id = id;
        this.playerId = playerId;
        this.currency = currency;
        this.balance = balance;
    }
    debit(amount) {
        if (this.balance.isLessThan(amount)) {
            throw new Error('Insufficient funds');
        }
        this.balance =
            this.balance.subtract(amount);
        this.version++;
    }
    credit(amount) {
        this.balance =
            this.balance.add(amount);
        this.version++;
    }
    getBalance() {
        return this.balance;
    }
    getVersion() {
        return this.version;
    }
    static open(id, playerId, initialBalance) {
        return new Wallet(id, playerId, initialBalance.currency, initialBalance);
    }
}
//# sourceMappingURL=vitest.config.e2e.js.map