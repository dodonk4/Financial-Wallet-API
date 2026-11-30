import { NotificationType } from "../../../domain/entities/NotificationType";

export interface NotificationJobData<T>{
    userId: string,
    type: NotificationType,
    payload: T,
}

export interface INotificationQueue{
    enqueue(data: NotificationJobData<unknown>): Promise<void>;
}