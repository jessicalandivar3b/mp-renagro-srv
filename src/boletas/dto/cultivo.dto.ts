import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString
} from 'class-validator';

export class CultivoDto {
  @IsNumber()
  id: number;
  @IsString()
  @IsOptional()
  nombreCultivo: string;
  @IsString()
  @IsOptional()
  otroNombreCultivo: string;
  @IsNumber()
  @IsOptional()
  superficiePlantada: number;
  @IsString()
  @IsOptional()
  superficiePlantadaUnidad: string;
  @IsNumber()
  @IsOptional()
  superficieRiego: number;
  @IsString()
  @IsOptional()
  superficieRiegoUnidad: string;
  @IsString()
  @IsOptional()
  metodoDeRiego: string;
  @IsString()
  @IsOptional()
  cultivoAsociado: string;
  @IsString()
  @IsOptional()
  formaCultivar: string;
  @IsBoolean()
  @IsOptional()
  isControlPlagasQuimico: boolean;
  @IsBoolean()
  @IsOptional()
  isControlPlagasOrganico: boolean;
  @IsNumber()
  @IsOptional()
  sacosDeUreaUsado: number;
  @IsBoolean()
  @IsOptional()
  isUsoFertilizanteQuimico: boolean;
  @IsBoolean()
  @IsOptional()
  isUsoFertilizanteOrganico: boolean;
  @IsBoolean()
  @IsOptional()
  isUsoSemillaNativaCampesina: boolean; ß
  @IsBoolean()
  @IsOptional()
  isUsoMaterialVegetativo: boolean;
  @IsBoolean()
  @IsOptional()
  isCertificacionOrganica: boolean;
  @IsBoolean()
  @IsOptional()
  isSeguroAgricola: boolean;
  @IsBoolean()
  @IsOptional()
  isLlevaRegistroProduccion: boolean;
}
