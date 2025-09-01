import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { IsCatalogo } from 'anotaciones/isCatalogo';
import { IsNumero } from 'anotaciones/isNumero';

export class PecuarioPorcinoDto {
  isLlevaRegistroPorcino: boolean;
  menos2MesMachoPorcino: number;
  menos2MesesHembrasPorcino: number;
  mas2MesMachoPorcino: number;
  mas2MesHembraPorcino: number;
  totalMachoPorcino: number;
  totalHembraPorcino: number;
  reproductorMachoPorcino: number;
  reproductorHembraPorcino: number;
  propioMachoPorcino: number;
  propioHembraPorcino: number;
  fuenteReprodruccionPorcina: string;
  isPestePorcinaClasica: boolean;
  isColibacilosisDiarrea: boolean;
  isPasteurellaNeumonia: boolean;
  isNeumoniaPorcinaEnzootica: boolean;
  isParvovirusMoquera: boolean;
  isFiebreAftosa: boolean;
  isOtra: boolean;
  isNinguna: boolean;
  isNoSabeNoResponde: boolean;
  isDescansoAlimentoPorcino: boolean;
  galponExistentePorcino: number;
  capacidadExplotacionCerdos: number;
}
