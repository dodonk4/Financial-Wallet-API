import { NotificationType } from "../../../domain/entities/NotificationType";

interface NotificationJobData<T>{
    userId: string,
    type: NotificationType,
    payload: T,
}

export interface INotificationQueue{
    enqueue(data: NotificationJobData<any>): Promise<void>;
}