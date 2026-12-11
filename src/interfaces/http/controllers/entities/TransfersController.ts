import { TransferUsecase } from "../../../../application/use-cases/transfers/transfer/TransferUseCase";
import { Request, Response } from "express";
import { BadRequestError } from "../../../../domain/errors/http/BadRequestError";
import { UnauthorizedError } from "../../../../domain/errors/http/UnauthorizedError";
import z from "zod";


export class TransfersController {
    constructor(
        private readonly transferUseCase: TransferUsecase,
    ) { }

    transfer = async (
        req: Request,
        res: Response
    ): Promise<void> => {
        if(!req.headers.authorization){
            throw new UnauthorizedError("User not authenticated");
        }

        const result = z.uuidv4().safeParse(
            req.get("Idempotency-Key")
        );

        if(!result.success){
            throw new BadRequestError("Idempotency-Key must be a UUID v4");
        }

        const idempotencyKey = result.data;

        if(!idempotencyKey){
            throw new BadRequestError("Idempotency Key not provided");
        }
        const response = await this.transferUseCase.execute(req.body, req.headers.authorization, idempotencyKey);
        res.status(201).json(response);
    }
}