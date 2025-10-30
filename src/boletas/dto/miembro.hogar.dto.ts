import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString
} from 'class-validator';

export class MiembroHogarDto {
  @IsNumber()
  id: number;
  @IsNumber()
  @IsOptional()
  noHogar: number;
  @IsString()
  @IsOptional()
  primerNombre: string;
  @IsString()
  @IsOptional()
  primerApellido: string;
  @IsString()
  @IsOptional()
  tipoIdentificacion: string;
  @IsString()
  @IsOptional()
  identificacion: string;
  @IsString()
  @IsOptional()
  relacionPersonaProd: string;
  @IsString()
  @IsOptional()
  manejoTerrenos: string;
  @IsNumber()
  @IsOptional()
  edad: number;
  @IsString()
  @IsOptional()
  genero: string;
  @IsString()
  @IsOptional()
  autoidentificacion: string;
  @IsString()
  @IsOptional()
  nivelInstruccion: string;
  @IsNumber()
  @IsOptional()
  anioMasAltoAprobado: number;
  @IsNumber()
  @IsOptional()
  numeroHorasSemanales: number;
  @IsBoolean()
  @IsOptional()
  isFueRemunerado: boolean;
  @IsNumber()
  @IsOptional()
  horasOtrasResponsabilidades: number;
}
