import { UserRepository } from "../../domain/repositories/UserRepository";
import { ProductRepository } from "../../domain/repositories/ProductRepository";
import { PurchaseValidationService } from "../../domain/services/PurchaseValidationService";
import { PurchaseCreateEvent } from "../../domain/events/PurchaseCreateEvent";
import { EventBus } from "../../domain/bus/EventBus";

export class PurchaseService {
  private userRepo: UserRepository;
  private productRepo: ProductRepository;
  private domainService: PurchaseValidationService
  private eventBus: EventBus

  constructor(userRepo: UserRepository, productRepo: ProductRepository, domainService: PurchaseValidationService, eventBus: EventBus) {
    this.userRepo = userRepo;
    this.productRepo = productRepo;
    this.domainService = domainService
    this.eventBus = eventBus
  }

  async execute(userId: string, productId: string) {
    const user = await this.userRepo.findById(userId);
    const product = await this.productRepo.findById(productId);

    if (user === null) {
      throw new Error("El usuario no existe");
    }

    if (product === null) {
      throw new Error("El producto no existe");
    }

    const precioFinal = this.domainService.calculateFinalPrice(user, product)

    const event = new PurchaseCreateEvent(product, user, precioFinal, 1)

    this.eventBus.publish(event)
  }
}