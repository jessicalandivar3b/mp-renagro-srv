import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { IsAlfanumerico } from 'anotaciones/isAlfanumerico';
import { IsCatalogo } from 'anotaciones/isCatalogo';
import { IsNumero } from 'anotaciones/isNumero';
import { IsTexto } from 'anotaciones/isTexto';

export class MiembroHogarDto {
  noHogar: number;
  primerNombre: string;
  primerApellido: string;
  tipoIdentificacion: string;
  identificacion: string;
  relacionPersonaProd: string;
  manejoTerrenos: string;
  edad: number;
  genero: string;
  autoidentificacion: string;
  nivelInstruccion: string;
  anioMasAltoAprobado: number;
  numeroHorasSemanales: number;
  isFueRemunerado: boolean;
  horasOtrasResponsabilidades: number;
}
