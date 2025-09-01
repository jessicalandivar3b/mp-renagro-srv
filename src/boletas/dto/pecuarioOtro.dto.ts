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
import { IsNumero } from 'anotaciones/isNumero';
import { IsTexto } from 'anotaciones/isTexto';

export class PecuarioOtroDto {
  isGanadoOvino: boolean;
  ganadoOvino: number;
  isGanadoCaprino: boolean;
  ganadoCaprino: number;
  isGanadoCaballar: boolean;
  ganadoCaballar: number;
  isGanadoMular: boolean;
  ganadoMular: number;
  isAsnos: boolean;
  ganadoAsnos: number;
  isColmenasAbejasMeliferas: boolean;
  colmenasAbejasMeliferas: number;
  isColmenasAbejasMeliponas: boolean;
  colmenasAbejasMeliponas: number;
  isAlpacas: boolean;
  alpacas: number;
  isLlamas: boolean;
  llamas: number;
  isCuyes: boolean;
  cuyes: number;
  isConejos: boolean;
  conejos: number;
  isPavos: boolean;
  pavos: number;
  isAvestruces: boolean;
  avestruces: number;
  isCodornices: boolean;
  codornices: number;
  isPatos: boolean;
  patos: number;
  isOtrasEspecies: boolean;
  otraEspecieNombre: string;
  otrasEspecies: number;
}
