import { Decimal } from 'decimal.js';

export class Money {
  private constructor(
    private readonly value: Decimal,
    readonly currency: string,
  ) {}

  static from(
    amount: string,
    currency: string,
  ): Money {

    if (
      !/^\d+(\.\d{2})?$/.test(amount)
    ) {
      throw new Error(
        'Invalid money format',
      );
    }

    return new Money(
      new Decimal(amount),
      currency,
    );
  }

  add(other: Money): Money {
    this.assertCurrency(other);

    return new Money(
      this.value.plus(other.value),
      this.currency,
    );
  }

  subtract(other: Money): Money {
    this.assertCurrency(other);

    return new Money(
      this.value.minus(other.value),
      this.currency,
    );
  }

  isLessThan(other: Money): boolean {
    this.assertCurrency(other);

    return this.value.lessThan(
      other.value,
    );
  }

  toString(): string {
    return this.value.toFixed(2);
  }

  private assertCurrency(
    other: Money,
  ) {
    if (
      this.currency !== other.currency
    ) {
      throw new Error(
        'Currency mismatch',
      );
    }
  }
}