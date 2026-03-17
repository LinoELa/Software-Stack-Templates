import { asyncHandler } from "../../utils/async-handler.js";
import { sendSuccess } from "../../utils/api-response.js";
import { memoService } from "./memo.service.js";

export const listMemos = asyncHandler(async (req, res) => {
  const result = await memoService.list(req.validated.query);

  return sendSuccess(res, {
    data: result.data,
    meta: {
      ...result.pagination,
      requestId: req.requestId
    }
  });
});

export const getMemoById = asyncHandler(async (req, res) => {
  const memo = await memoService.getById(req.validated.params.id);

  return sendSuccess(res, {
    data: memo,
    meta: {
      requestId: req.requestId
    }
  });
});

export const createMemo = asyncHandler(async (req, res) => {
  const memo = await memoService.create(req.validated.body);

  return sendSuccess(res, {
    statusCode: 201,
    message: "Memo created successfully",
    data: memo,
    meta: {
      requestId: req.requestId
    }
  });
});

export const updateMemo = asyncHandler(async (req, res) => {
  const memo = await memoService.update(req.validated.params.id, req.validated.body);

  return sendSuccess(res, {
    message: "Memo updated successfully",
    data: memo,
    meta: {
      requestId: req.requestId
    }
  });
});

export const deleteMemo = asyncHandler(async (req, res) => {
  await memoService.delete(req.validated.params.id);

  return sendSuccess(res, {
    message: "Memo deleted successfully",
    meta: {
      requestId: req.requestId
    }
  });
});
