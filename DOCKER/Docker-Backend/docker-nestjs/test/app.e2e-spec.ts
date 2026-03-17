import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import request from "supertest";
import { AppModule } from "../src/app.module";
import { MemosService } from "../src/memos/memos.service";
import { setupApp } from "../src/setup-app";

describe("Nest API template (e2e)", () => {
  let app: INestApplication;
  let memosService: MemosService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    }).compile();

    app = moduleFixture.createNestApplication();
    await setupApp(app);
    await app.init();

    memosService = app.get(MemosService);
  });

  beforeEach(() => {
    memosService.clear();
  });

  afterAll(async () => {
    await app.close();
  });

  it("GET /health", async () => {
    const response = await request(app.getHttpServer()).get("/health");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe("ok");
  });

  it("supports the memos CRUD flow", async () => {
    const createResponse = await request(app.getHttpServer()).post("/api/v1/memos").send({
      title: "Primer memo",
      content: "Contenido inicial"
    });

    expect(createResponse.status).toBe(201);
    expect(createResponse.body.success).toBe(true);

    const memoId = createResponse.body.data.id;

    const listResponse = await request(app.getHttpServer()).get("/api/v1/memos");
    expect(listResponse.status).toBe(200);
    expect(listResponse.body.data).toHaveLength(1);

    const updateResponse = await request(app.getHttpServer())
      .patch(`/api/v1/memos/${memoId}`)
      .send({ content: "Contenido actualizado" });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.data.content).toBe("Contenido actualizado");

    const deleteResponse = await request(app.getHttpServer()).delete(
      `/api/v1/memos/${memoId}`
    );

    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body.message).toBe("Memo deleted successfully");

    const getDeletedResponse = await request(app.getHttpServer()).get(
      `/api/v1/memos/${memoId}`
    );

    expect(getDeletedResponse.status).toBe(404);
    expect(getDeletedResponse.body.success).toBe(false);
  });
});
