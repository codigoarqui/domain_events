import { EventHandler } from "../../domain/bus/EventHandler";
import { PurchaseCreateEvent } from "../../domain/events/PurchaseCreateEvent";
import { UserRepository } from "../../domain/repositories/UserRepository";

export class SubtractUserCreditOnPurchaseCreated implements EventHandler {

    private userRepo: UserRepository

    constructor(userRepo: UserRepository){
        this.userRepo = userRepo
    }

    async handle(event: PurchaseCreateEvent): Promise<void> {
        const user = event.user

        user.retirarCredito(event.totalPrice)
        await this.userRepo.save(user)

        console.log('Crédito retirado al usuario')
    }
    
}