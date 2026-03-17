import { Router } from "express";
import { memoRouter } from "../modules/memos/memo.routes.js";

const router = Router();

router.use("/memos", memoRouter);

export default router;
