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

export class CultivoDto {
  nombreCultivo: string;
  otroNombreCultivo: string;
  superficiePlantada: number;
  superficiePlantadaUnidad: string;
  superficieRiego: number;
  superficieRiegoUnidad: string;
  metodoDeRiego: string;
  cultivoAsociado: string;
  formaCultivar: string;
  isControlPlagasQuimico: boolean;
  isControlPlagasOrganico: boolean;
  sacosDeUreaUsado: number;
  isUsoFertilizanteQuimico: boolean;
  isUsoFertilizanteOrganico: boolean;
  isUsoSemillaNativaCampesina: boolean;
  isUsoMaterialVegetativo: boolean;
  isCertificacionOrganica: boolean;
  isSeguroAgricola: boolean;
  isLlevaRegistroProduccion: boolean;
}
