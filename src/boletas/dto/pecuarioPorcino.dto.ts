import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString
} from 'class-validator';

export class PecuarioPorcinoDto {
  @IsNumber()
  @IsOptional()
  id: number;
  @IsBoolean()
  @IsOptional()
  isLlevaRegistroPorcino: boolean;
  @IsNumber()
  @IsOptional()
  menos2MesMachoPorcino: number;
  @IsNumber()
  @IsOptional()
  menos2MesesHembrasPorcino: number;
  @IsNumber()
  @IsOptional()
  mas2MesMachoPorcino: number;
  @IsNumber()
  @IsOptional()
  mas2MesHembraPorcino: number;
  @IsNumber()
  @IsOptional()
  totalMachoPorcino: number;
  @IsNumber()
  @IsOptional()
  totalHembraPorcino: number;
  @IsNumber()
  @IsOptional()
  reproductorMachoPorcino: number;
  @IsNumber()
  @IsOptional()
  reproductorHembraPorcino: number;
  @IsNumber()
  @IsOptional()
  propioMachoPorcino: number;
  @IsNumber()
  @IsOptional()
  propioHembraPorcino: number;
  @IsString()
  @IsOptional()
  fuenteReprodruccionPorcina: string;
  @IsBoolean()
  @IsOptional()
  isPestePorcinaClasica: boolean;
  @IsBoolean()
  @IsOptional()
  isColibacilosisDiarrea: boolean;
  @IsBoolean()
  @IsOptional()
  isPasteurellaNeumonia: boolean;
  @IsBoolean()
  @IsOptional()
  isNeumoniaPorcinaEnzootica: boolean;
  @IsBoolean()
  @IsOptional()
  isParvovirusMoquera: boolean;
  @IsBoolean()
  @IsOptional()
  isFiebreAftosa: boolean;
  @IsBoolean()
  @IsOptional()
  isOtra: boolean;
  @IsBoolean()
  @IsOptional()
  isNinguna: boolean;
  @IsBoolean()
  @IsOptional()
  isNoSabeNoResponde: boolean;
  @IsBoolean()
  @IsOptional()
  isDescansoAlimentoPorcino: boolean;
  @IsNumber()
  @IsOptional()
  galponExistentePorcino: number;
  @IsNumber()
  @IsOptional()
  capacidadExplotacionCerdos: number;
}
