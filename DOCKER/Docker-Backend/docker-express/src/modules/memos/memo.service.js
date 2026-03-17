import { AppError } from "../../utils/app-error.js";
import { memoRepository } from "./memo.repository.js";

class MemoService {
  constructor(repository) {
    this.repository = repository;
  }

  async list(query) {
    return this.repository.findAll(query);
  }

  async getById(id) {
    const memo = await this.repository.findById(id);

    if (!memo) {
      throw new AppError("Memo not found", 404, "MEMO_NOT_FOUND");
    }

    return memo;
  }

  async create(payload) {
    return this.repository.create(payload);
  }

  async update(id, payload) {
    const memo = await this.repository.update(id, payload);

    if (!memo) {
      throw new AppError("Memo not found", 404, "MEMO_NOT_FOUND");
    }

    return memo;
  }

  async delete(id) {
    const deleted = await this.repository.delete(id);

    if (!deleted) {
      throw new AppError("Memo not found", 404, "MEMO_NOT_FOUND");
    }
  }
}

export const memoService = new MemoService(memoRepository);
