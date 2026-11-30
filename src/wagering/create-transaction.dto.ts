export class CreateTransactionDto {
  walletId!: string;

  kind!: string;

  money!: {
    amount: string;
    currency: string;
  };
}