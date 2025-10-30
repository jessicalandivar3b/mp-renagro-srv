import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString
} from 'class-validator';
import { CultivoDto } from './cultivo.dto';
import { CultivoForestalDto } from './cultivo.forestal.dto';

export class TerrenoDto {
  @IsNumber()
  id: number;
  @IsNumber()
  @IsOptional()
  terrenoNo: number;
  @IsString()
  @IsOptional()
  tenencia: string;
  @IsString()
  @IsOptional()
  accesoTierra: string;
  @IsString()
  @IsOptional()
  coberturaTierra: string;
  @IsString()
  @IsOptional()
  superficieUnidad: string;
  @IsNumber()
  @IsOptional()
  superficie: number;
  @IsBoolean()
  @IsOptional()
  isInfraestructura: boolean;
  @IsBoolean()
  @IsOptional()
  isManoDeObra: boolean;
  @IsBoolean()
  @IsOptional()
  isMaquinariaImplementos: boolean;
  @IsBoolean()
  @IsOptional()
  isTerrenoPrincipal: boolean;
  @IsBoolean()
  @IsOptional()
  isCultivoEnTerrenos: boolean;
  @IsArray()
  @IsOptional()
  cultivos: Array<CultivoDto>;
  @IsBoolean()
  @IsOptional()
  isPoseeEspeciesForestales: boolean;
  @IsArray()
  @IsOptional()
  cultivosForestales: Array<CultivoForestalDto>;
}
