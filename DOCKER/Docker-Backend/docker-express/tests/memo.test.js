import assert from "node:assert/strict";
import test from "node:test";
import request from "supertest";
import { memoRepository } from "../src/modules/memos/memo.repository.js";
import app from "../src/app.js";

test("memo resource supports create, read, update and delete", async () => {
  memoRepository.clear();

  const createResponse = await request(app).post("/api/v1/memos").send({
    title: "Primer memo",
    content: "Contenido inicial"
  });

  assert.equal(createResponse.status, 201);
  assert.equal(createResponse.body.success, true);
  assert.equal(createResponse.body.data.title, "Primer memo");

  const memoId = createResponse.body.data.id;

  const listResponse = await request(app).get("/api/v1/memos");

  assert.equal(listResponse.status, 200);
  assert.equal(listResponse.body.data.length, 1);

  const updateResponse = await request(app).patch(`/api/v1/memos/${memoId}`).send({
    content: "Contenido actualizado"
  });

  assert.equal(updateResponse.status, 200);
  assert.equal(updateResponse.body.data.content, "Contenido actualizado");

  const deleteResponse = await request(app).delete(`/api/v1/memos/${memoId}`);

  assert.equal(deleteResponse.status, 200);
  assert.equal(deleteResponse.body.message, "Memo deleted successfully");

  const getDeletedResponse = await request(app).get(`/api/v1/memos/${memoId}`);

  assert.equal(getDeletedResponse.status, 404);
  assert.equal(getDeletedResponse.body.success, false);
});
