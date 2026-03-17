import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req
} from "@nestjs/common";
import { RequestWithRequestId } from "../common/interfaces/request-with-request-id.interface";
import { buildSuccessResponse } from "../common/utils/api-response.util";
import { CreateMemoDto } from "./dto/create-memo.dto";
import { ListMemosQueryDto } from "./dto/list-memos-query.dto";
import { UpdateMemoDto } from "./dto/update-memo.dto";
import { MemosService } from "./memos.service";

@Controller("memos")
export class MemosController {
  constructor(private readonly memosService: MemosService) {}

  @Get()
  findAll(
    @Query() query: ListMemosQueryDto,
    @Req() request: RequestWithRequestId
  ) {
    const result = this.memosService.findAll(query);

    return buildSuccessResponse({
      request,
      data: result.data,
      meta: result.meta
    });
  }

  @Get(":id")
  findOne(
    @Param("id", ParseIntPipe) id: number,
    @Req() request: RequestWithRequestId
  ) {
    return buildSuccessResponse({
      request,
      data: this.memosService.findOne(id)
    });
  }

  @Post()
  create(
    @Body() payload: CreateMemoDto,
    @Req() request: RequestWithRequestId
  ) {
    return buildSuccessResponse({
      request,
      data: this.memosService.create(payload),
      message: "Memo created successfully"
    });
  }

  @Patch(":id")
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() payload: UpdateMemoDto,
    @Req() request: RequestWithRequestId
  ) {
    return buildSuccessResponse({
      request,
      data: this.memosService.update(id, payload),
      message: "Memo updated successfully"
    });
  }

  @Delete(":id")
  @HttpCode(HttpStatus.OK)
  remove(
    @Param("id", ParseIntPipe) id: number,
    @Req() request: RequestWithRequestId
  ) {
    this.memosService.remove(id);

    return buildSuccessResponse({
      request,
      message: "Memo deleted successfully"
    });
  }
}
