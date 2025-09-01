import { ApiProperty } from '@nestjs/swagger';
import {
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { IsCatalogo } from 'anotaciones/isCatalogo';
import { IsNumero } from 'anotaciones/isNumero';
import { IsTexto } from 'anotaciones/isTexto';

export class CultivoForestalDto {
  nombreEspecieForestal: string;
  otroNombreEspecieForestal: string;
  edadEspecieForestal: number;
  superficiePlantada: number;
  superficiePlantadaUnidad: string;
  principalDestinoDeUso: string;
}
