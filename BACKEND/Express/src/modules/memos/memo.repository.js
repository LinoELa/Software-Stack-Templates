class InMemoryMemoRepository {
  constructor() {
    this.items = new Map();
    this.nextId = 1;
  }

  async findAll({ page, pageSize, search }) {
    const normalizedSearch = search?.trim().toLowerCase();
    const values = Array.from(this.items.values()).sort((left, right) => right.id - left.id);
    const filteredItems = normalizedSearch
      ? values.filter((memo) => {
          const haystack = `${memo.title} ${memo.content}`.toLowerCase();
          return haystack.includes(normalizedSearch);
        })
      : values;

    const totalItems = filteredItems.length;
    const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / pageSize);
    const startIndex = (page - 1) * pageSize;
    const data = filteredItems.slice(startIndex, startIndex + pageSize);

    return {
      data,
      pagination: {
        page,
        pageSize,
        totalItems,
        totalPages
      }
    };
  }

  async findById(id) {
    return this.items.get(id) ?? null;
  }

  async create(payload) {
    const now = new Date().toISOString();
    const memo = {
      id: this.nextId++,
      title: payload.title,
      content: payload.content,
      createdAt: now,
      updatedAt: now
    };

    this.items.set(memo.id, memo);
    return memo;
  }

  async update(id, payload) {
    const memo = this.items.get(id);

    if (!memo) {
      return null;
    }

    const updatedMemo = {
      ...memo,
      ...payload,
      updatedAt: new Date().toISOString()
    };

    this.items.set(id, updatedMemo);
    return updatedMemo;
  }

  async delete(id) {
    return this.items.delete(id);
  }

  clear() {
    this.items.clear();
    this.nextId = 1;
  }
}

export const memoRepository = new InMemoryMemoRepository();
