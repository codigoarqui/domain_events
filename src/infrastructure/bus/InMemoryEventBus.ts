import { EventBus } from "../../domain/bus/EventBus";
import { EventHandler } from "../../domain/bus/EventHandler";

export class InMemoryEventBus implements EventBus{

    private handlers: Map<string, EventHandler[]> = new Map()

    async publish(event: any): Promise<void> {
        const eventName = event.constructor.name
        const subscribers = this.handlers.get(eventName) || []

        for(const subscriber of subscribers){
            await subscriber.handle.call(subscriber, event)
        }
    }
    
    subscribe(eventName: string, handler: any): void {
        const currentHandlers = this.handlers.get(eventName) || []
        currentHandlers.push(handler)
        this.handlers.set(eventName, currentHandlers)
    }
    
}