import { IsDateString, IsInt, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateAvanceDto {
  @IsOptional()
  @IsDateString()
  ava_fecha?: Date;

  @IsString()
  indId: string;

  @IsOptional()
  @IsInt()
  ava_parroquia: number;

  @IsOptional()
  @IsNumber()
  ava_valor?: number;
}
