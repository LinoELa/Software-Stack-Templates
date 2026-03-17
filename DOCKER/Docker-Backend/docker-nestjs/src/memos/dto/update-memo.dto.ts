import { IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateMemoDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  content?: string;
}
