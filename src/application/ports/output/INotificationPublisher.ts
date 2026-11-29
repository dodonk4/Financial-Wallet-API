import { Transaction } from "../../../domain/entities/Transaction";

//Deprecated. Delete
export interface INotificationPublisher {
    disconnectClient(userId: string): void
    emitSuccesfulTransaction(transaction: Transaction, userId: string): void

}