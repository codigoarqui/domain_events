import { Product } from "../entities/Product";
import { User } from "../entities/User";
import { ICurrencyConverter } from "../interfaces/ICurrencyConverter";

export class PurchaseValidationService {

    private currencyConverter: ICurrencyConverter

    constructor(currencyConverter: ICurrencyConverter){
        this.currencyConverter = currencyConverter
    }

    public calculateFinalPrice(usuario: User, producto: Product): number {
        let precio = producto.getPrice()

        if (usuario.getIsVip()){
            precio = precio * 0.9
        }

        return this.currencyConverter.convert(precio)
    }
}