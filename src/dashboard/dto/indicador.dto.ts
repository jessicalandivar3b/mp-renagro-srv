import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';

export class IndicadorDto {
  @IsString()
  indId: string;

  @IsOptional()
  @IsString()
  indNombre: string;

  @IsOptional()
  @IsString()
  indUnidad: string;

  @IsOptional()
  @IsString()
  @IsIn(['duplicado', 'porcentaje', 'valor', 'promedio', 'barras', 'V'])
  indTipo: string;

  @IsOptional()
  @IsString()
  indOptimo?: string;

  @IsOptional()
  @IsString()
  indAtencion?: string;

  @IsOptional()
  @IsString()
  indCuidado?: string;

  @IsOptional()
  @IsString()
  indNombreOriginal?: string;

  @IsOptional()
  @IsInt()
  indOrden: number;

  @IsOptional()
  @IsString()
  indUbicacion?: string;

  @IsOptional()
  @IsString()
  indOrigen?: string;

  @IsOptional()
  @IsString()
  indCampo?: string;
}