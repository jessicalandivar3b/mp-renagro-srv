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

export class PecuarioBovinoDto {
  isBovinoRegistroProduccion: boolean;
  terneros: number;
  toretes: number;
  toros: number;
  subtotalMachos: number;
  terneras: number;
  vaconas: number;
  vacasEnProduccion: number;
  vacasSecas: number;
  subtotalHembras: number;
  totalGanado: number;
  propositoParaLechePropio: number;
  propositoParaCarnePropio: number;
  doblePropositoPropio: number;
  subtotalPropio: number;
  propositoParaLecheAjeno: number;
  propositoParaCarneAjeno: number;
  doblePropositoAjeno: number;
  subtotalAjenos: number;
  noSabeProposito: number;
  totalGanadoProposito: number;
  isVacaOrdeniadaAyer: boolean;
  litrosLecheObtenido: number;
  principalFormaReproduccion: string;
  isVacunaBrucelosis: boolean;
  isVacunaCarbunco: boolean;
  isVacunaFiebreAftosa: boolean;
  isVacunaIBR: boolean;
  isVacunaPapilomatosisBovina: boolean;
  isNingunaVacuna: boolean;
  isNoSabeVacuna: boolean;
  isOtraVacuna: boolean;
  otraVacuna: string;
  principalProduccionGanado: string;
  ordeniadora: string;
  tanqueEnfriamiento: string;
  isDescansoAlimentoBovino: boolean;
  numeroGalpones: number;
  capacidadTotalExplotacion: number;
}
