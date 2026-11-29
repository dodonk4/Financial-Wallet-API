import { DomainEvent } from "../../../domain/events/DomainEvent";

export type EventHandler<T extends DomainEvent> =
  (event: T) => Promise<void> | void;

export interface IEventPublisher {
  publish(event: object): Promise<void>;
  subscribe<T extends DomainEvent>(
    eventName: string,
    handler: EventHandler<T>,
  ): Promise<void>
}