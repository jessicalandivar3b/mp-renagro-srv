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
import { IsCatalogo } from 'anotaciones/isCatalogo';
import { IsNumero } from 'anotaciones/isNumero';
import { IsTexto } from 'anotaciones/isTexto';
import { Parametros } from 'utils/parametros';

export class PecuarioPolloDto {
  isLlevaRegistroPollo: boolean;
  isNewcastleEnfermedad: boolean;
  isSalmonellaEnfermedad: boolean;
  isGumboroEnfermedad: boolean;
  isTRTEnfermedad: boolean;
  isBronquitisEnfermedad: boolean;
  isMycoplasmaEnfermedad: boolean;
  isLlaringotraqueitisEnfermedad: boolean;
  isNingunaEnfermedad: boolean;
  isOtrasEnfermedad: boolean;
  otraEnfermedad: string;
  isPollosCorresponde: boolean;
  numAvesTraspatio: number;
  numBroilers: number;
  numReproLivianos: number;
  numReproPesados: number;
  numPonedoras: number;
  numCiclosBroilers: number;
  numCiclosReproPesados: number;
  numCiclosReproLivianos: number;
  numCiclosPonedoras: number;
  razonNoRegistro: string;
  otraRazonNoRegistro: string;
  galponesPollos: number;
  explotacionPollos: number;
}
