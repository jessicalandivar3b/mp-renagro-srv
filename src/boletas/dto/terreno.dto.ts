import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { IsCatalogo } from 'anotaciones/isCatalogo';
import { IsNumero } from 'anotaciones/isNumero';
import { CultivoDto } from './cultivo.dto';
import { CultivoForestalDto } from './cultivo.forestal.dto';

export class TerrenoDto {
  terrenoNo: number;
  tenencia: string;
  accesoTierra: string;
  coberturaTierra: string;
  superficieUnidad: string;
  superficie: number;
  isInfraestructura: boolean;
  isManoDeObra: boolean;
  isMaquinariaImplementos: boolean;
  isTerrenoPrincipal: boolean;
  isCultivoEnTerrenos: boolean;
  cultivos: Array<CultivoDto>;
  isPoseeEspeciesForestales: boolean;
  cultivosForestales: Array<CultivoForestalDto>;
}
