import { readonly } from "zod"
import { IAccountRepository } from "../../application/ports/output/IAccountRepository";
import { INotificationQueue } from "../../application/ports/output/INotificationQueue";
import { TransactionCompleted } from "../../domain/events/TransactionCompleted";
import { EventHandler } from "../../application/ports/output/IEventPublisher";
import { NotificationType } from "../../domain/entities/NotificationType";

type ReportError = (error: unknown, message: string) => void;

export class NotificationEventHandler {
    constructor(
        private readonly accounts: IAccountRepository,
        private readonly queue: INotificationQueue,
        private readonly reportError: ReportError,
    ){}

    readonly handle: EventHandler<TransactionCompleted> = async (event) => {
        try {
            const [origin, destination] = await Promise.all([
                this.accounts.findById(event.originAccountId),
                this.accounts.findById(event.destinationAccountId),
            ]);

            await Promise.all([
                this.queue.enqueue({
                    userId: origin.userId,
                    type: NotificationType.TRANSFER_SENT,
                    payload: {
                        transactionId: event.transactionId,
                        amount: event.amount,
                        currency: event.currency,
                    },
                }),
                this.queue.enqueue({
                    userId: destination.userId,
                    type: NotificationType.TRANSFER_RECEIVED,
                    payload: {
                        transactionId: event.transactionId,
                        amount: event.amount,
                        currency: event.currency,
                    },
                }),
            ]);
        } catch (error) {
            this.reportError(
                error,
                `No se pudieron encolar las notificaciones de ${event.transactionId}`,
            )
        }
    }
}