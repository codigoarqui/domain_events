import { Product } from "../entities/Product";
import { User } from "../entities/User";

export class PurchaseCreateEvent {
    public product: Product
    public user: User
    public totalPrice: number
    public quantity: number
    public dateTimeOccurred: Date

    constructor(product: Product, user: User, totalPrice: number, quantity: number){
        this.dateTimeOccurred = new Date()
        this.product = product
        this.user = user
        this.totalPrice = totalPrice
        this.quantity = quantity
    }
}