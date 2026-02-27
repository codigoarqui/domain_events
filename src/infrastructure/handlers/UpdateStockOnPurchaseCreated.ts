import { EventHandler } from "../../domain/bus/EventHandler";
import { PurchaseCreateEvent } from "../../domain/events/PurchaseCreateEvent";
import { ProductRepository } from "../../domain/repositories/ProductRepository";

export class UpdateStockOnPurchaseCreated implements EventHandler {

    private productRepo: ProductRepository

    constructor(productRepo: ProductRepository){
        this.productRepo = productRepo
    }

    async handle(event: PurchaseCreateEvent): Promise<void> {
        const product = event.product

        product.descontarStock(event.quantity)
        await this.productRepo.save(product)

        console.log('Stock actualizado')
    }
    
}