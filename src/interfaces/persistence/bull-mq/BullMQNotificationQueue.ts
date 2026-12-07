import { ConnectionOptions, Queue } from "bullmq";
import { INotificationQueue, NotificationJobData } from "../../../application/ports/output/INotificationQueue";

export class BullMQNotificationQueue implements INotificationQueue{

    private readonly queue: Queue<NotificationJobData<unknown>>;

    constructor(connection: ConnectionOptions) {
        this.queue = new Queue<NotificationJobData<unknown>>("notifications", {
            connection,
            defaultJobOptions: {
                attempts: 5,
                backoff: {
                    type: "exponential",
                    delay: 2000
                },
                priority: 1
            }
        })
    }

    async enqueue(data: NotificationJobData<unknown>): Promise<void> {
        await this.queue.add(data.type, data);
    }

    async close(): Promise<void>{
        await this.queue.close();
    }
}