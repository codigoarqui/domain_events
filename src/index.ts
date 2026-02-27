import { PurchaseService } from "./application/services/PurchaseService";
import { PurchaseCreateEvent } from "./domain/events/PurchaseCreateEvent";
import { PurchaseValidationService } from "./domain/services/PurchaseValidationService";
import { InMemoryEventBus } from "./infrastructure/bus/InMemoryEventBus";
import { ExchangeRateApi } from "./infrastructure/External/ExchangeRateApi";
import { SubtractUserCreditOnPurchaseCreated } from "./infrastructure/handlers/SubtractUserCreditOnPurchaseCreated";
import { UpdateStockOnPurchaseCreated } from "./infrastructure/handlers/UpdateStockOnPurchaseCreated";
import { InMemoryProductRepository } from "./infrastructure/repositories/InMemoryProductRepository";
import { InMemoryUserRepository } from "./infrastructure/repositories/InMemoryUserRepository";

async function main() {
  const userRepo = new InMemoryUserRepository();
  const productRepo = new InMemoryProductRepository();

  const eventBus = new InMemoryEventBus()
  
  const stockHandler = new UpdateStockOnPurchaseCreated(productRepo)
  const creditHandler = new SubtractUserCreditOnPurchaseCreated(userRepo)
  
  eventBus.subscribe(PurchaseCreateEvent.name, stockHandler)
  eventBus.subscribe(PurchaseCreateEvent.name, creditHandler)
  
  const exchangeRateApi = new ExchangeRateApi()
  const domainService = new PurchaseValidationService(exchangeRateApi)
  
  const service = new PurchaseService(userRepo, productRepo, domainService, eventBus);

  console.log("--- INICIANDO PROCESO DE COMPRA ---");
  
  try {
    await service.execute("1", "101");
    console.log("--- COMPRA FINALIZADA ---");
  } catch (error: any) {
    console.log("ERROR: " + error.message);
  }
}

main();