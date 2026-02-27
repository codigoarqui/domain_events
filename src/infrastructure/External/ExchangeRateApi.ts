import { ICurrencyConverter } from "../../domain/interfaces/ICurrencyConverter";

export class ExchangeRateApi implements ICurrencyConverter{
    convert(amount: number): number {
        const rate = 4000
        return amount * rate
    }
}