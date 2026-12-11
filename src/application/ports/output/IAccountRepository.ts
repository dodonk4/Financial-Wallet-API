import { Account } from "../../../domain/entities/Account";
import { Direction } from "../../../domain/entities/Direction";

export interface IAccountRepository {
  create(account: Account): Promise<Account>;

  lockByIds(accountIds: string[]): Promise<void>;

  findById(id: string): Promise<Account>;

  updateAmountById(id: string, amount: number, direction: Direction): Promise<Account>

  findAllUserAccounts(userId: string): Promise<Account[]>
}