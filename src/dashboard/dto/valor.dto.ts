import { IsString, IsOptional, IsNumber, IsInt, IsDateString } from 'class-validator';

export class ValorDto {
  @IsOptional()
  @IsDateString()
  valFecha?: string;

  @IsString()
  indId: string;

  @IsInt()
  valParroquia: number;

  @IsOptional()
  @IsInt() Ø
  valPoligono?: number;

  @IsOptional()
  @IsString()
  valCategoria?: string;

  @IsNumber()
  valValor: number;

  @IsOptional()
  @IsNumber()
  valValorMeta?: number;

  @IsOptional()
  @IsNumber()
  valValorReal?: number;
}