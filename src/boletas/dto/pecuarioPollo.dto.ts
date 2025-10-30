import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString
} from 'class-validator';

export class PecuarioPolloDto {
  @IsNumber()
  @IsOptional()
  id: number;
  @IsBoolean()
  @IsOptional()
  isLlevaRegistroPollo: boolean;
  @IsBoolean()
  @IsOptional()
  isNewcastleEnfermedad: boolean;
  @IsBoolean()
  @IsOptional()
  isSalmonellaEnfermedad: boolean;
  @IsBoolean()
  @IsOptional()
  isGumboroEnfermedad: boolean;
  @IsBoolean()
  @IsOptional()
  isTRTEnfermedad: boolean;
  @IsBoolean()
  @IsOptional()
  isBronquitisEnfermedad: boolean;
  @IsBoolean()
  @IsOptional()
  isMycoplasmaEnfermedad: boolean;
  @IsBoolean()
  @IsOptional()
  isLlaringotraqueitisEnfermedad: boolean;
  @IsBoolean()
  @IsOptional()
  isNingunaEnfermedad: boolean;
  @IsBoolean()
  @IsOptional()
  isOtrasEnfermedad: boolean;
  @IsString()
  @IsOptional()
  otraEnfermedad: string;
  @IsBoolean()
  @IsOptional()
  isPollosCorresponde: boolean;
  @IsNumber()
  @IsOptional()
  numAvesTraspatio: number;
  @IsNumber()
  @IsOptional()
  numBroilers: number;
  @IsNumber()
  @IsOptional()
  numReproLivianos: number;
  @IsNumber()
  @IsOptional()
  numReproPesados: number;
  @IsNumber()
  @IsOptional()
  numPonedoras: number;
  @IsNumber()
  @IsOptional()
  numCiclosBroilers: number;
  @IsNumber()
  @IsOptional()
  numCiclosReproPesados: number;
  @IsNumber()
  @IsOptional()
  numCiclosReproLivianos: number;
  @IsNumber()
  @IsOptional()
  numCiclosPonedoras: number;
  @IsString()
  @IsOptional()
  razonNoRegistro: string;
  @IsString()
  @IsOptional()
  otraRazonNoRegistro: string;
  @IsNumber()
  @IsOptional()
  galponesPollos: number;
  @IsNumber()
  @IsOptional()
  explotacionPollos: number;
}
