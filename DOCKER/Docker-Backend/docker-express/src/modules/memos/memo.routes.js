import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware.js";
import {
  createMemo,
  deleteMemo,
  getMemoById,
  listMemos,
  updateMemo
} from "./memo.controller.js";
import {
  createMemoSchema,
  listMemosSchema,
  memoIdSchema,
  updateMemoSchema
} from "./memo.schema.js";

const router = Router();

router.get("/", validate(listMemosSchema), listMemos);
router.get("/:id", validate(memoIdSchema), getMemoById);
router.post("/", validate(createMemoSchema), createMemo);
router.patch("/:id", validate(updateMemoSchema), updateMemo);
router.delete("/:id", validate(memoIdSchema), deleteMemo);

export { router as memoRouter };
