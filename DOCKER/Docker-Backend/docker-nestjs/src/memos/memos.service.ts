import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateMemoDto } from "./dto/create-memo.dto";
import { ListMemosQueryDto } from "./dto/list-memos-query.dto";
import { UpdateMemoDto } from "./dto/update-memo.dto";
import { Memo } from "./entities/memo.entity";

@Injectable()
export class MemosService {
  private readonly memos: Memo[] = [];
  private nextId = 1;

  findAll(query: ListMemosQueryDto) {
    const normalizedSearch = query.search?.trim().toLowerCase();
    const filteredItems = normalizedSearch
      ? this.memos.filter((memo) =>
          `${memo.title} ${memo.content}`.toLowerCase().includes(normalizedSearch)
        )
      : this.memos;

    const sortedItems = [...filteredItems].sort((left, right) => right.id - left.id);
    const totalItems = sortedItems.length;
    const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / query.pageSize);

    if (totalPages > 0 && query.page > totalPages) {
      throw new NotFoundException("Page not found");
    }

    const startIndex = (query.page - 1) * query.pageSize;
    const data = sortedItems.slice(startIndex, startIndex + query.pageSize);

    return {
      data,
      meta: {
        page: query.page,
        pageSize: query.pageSize,
        totalItems,
        totalPages
      }
    };
  }

  findOne(id: number) {
    const memo = this.memos.find((item) => item.id === id);

    if (!memo) {
      throw new NotFoundException("Memo not found");
    }

    return memo;
  }

  create(payload: CreateMemoDto) {
    const timestamp = new Date().toISOString();
    const memo: Memo = {
      id: this.nextId++,
      title: payload.title,
      content: payload.content,
      createdAt: timestamp,
      updatedAt: timestamp
    };

    this.memos.push(memo);
    return memo;
  }

  update(id: number, payload: UpdateMemoDto) {
    if (!payload.title && !payload.content) {
      throw new BadRequestException("At least one field must be provided");
    }

    const memo = this.findOne(id);

    if (payload.title !== undefined) {
      memo.title = payload.title;
    }

    if (payload.content !== undefined) {
      memo.content = payload.content;
    }

    memo.updatedAt = new Date().toISOString();
    return memo;
  }

  remove(id: number) {
    const index = this.memos.findIndex((memo) => memo.id === id);

    if (index === -1) {
      throw new NotFoundException("Memo not found");
    }

    this.memos.splice(index, 1);
  }

  clear() {
    this.memos.length = 0;
    this.nextId = 1;
  }
}
