import { EventEmitter } from "node:events";

import type { DomainEvent } from "../../domain/events/DomainEvent";
import { EventHandler, IEventPublisher } from "../../application/ports/output/IEventPublisher";


export class NodeEventPublisher implements IEventPublisher {
  private readonly emitter = new EventEmitter();

  async publish(event: DomainEvent): Promise<void> {
    this.emitter.emit(event.eventName, event);
  }

  async subscribe<T extends DomainEvent>(
    eventName: string,
    handler: EventHandler<T>,
  ): Promise<void> {
    this.emitter.on(eventName, async (event: T) => {
      await handler(event);
    });
  }
}