import { MemosService } from "./memos.service";

describe("MemosService", () => {
  let service: MemosService;

  beforeEach(() => {
    service = new MemosService();
  });

  it("creates and retrieves a memo", () => {
    const memo = service.create({
      title: "Primer memo",
      content: "Contenido inicial"
    });

    const storedMemo = service.findOne(memo.id);

    expect(storedMemo.title).toBe("Primer memo");
    expect(storedMemo.content).toBe("Contenido inicial");
  });
});
