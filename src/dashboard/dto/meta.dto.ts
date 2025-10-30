
import { IsDateString, IsInt, IsNumber, IsString } from 'class-validator';

export class MetaDto {
  @IsDateString()
  metFecha: string;

  @IsString()
  indId: string;

  @IsInt()
  metParroquia: number;

  @IsNumber()
  metValor: number;
}