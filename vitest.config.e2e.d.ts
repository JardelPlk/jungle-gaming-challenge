import { Money } from './src/domain/money/money.js';
declare const _default: import("vite").UserConfig;
export default _default;
export declare class Wallet {
    readonly id: string;
    readonly playerId: string;
    readonly currency: string;
    private balance;
    private version;
    constructor(id: string, playerId: string, currency: string, balance: Money);
    debit(amount: Money): void;
    credit(amount: Money): void;
    getBalance(): Money;
    getVersion(): number;
    static open(id: string, playerId: string, initialBalance: Money): Wallet;
}
