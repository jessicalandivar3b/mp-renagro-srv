import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString
} from 'class-validator';

export class PecuarioOtroDto {
  @IsNumber()
  @IsOptional()
  id: number;
  @IsBoolean()
  @IsOptional()
  isGanadoOvino: boolean;
  @IsNumber()
  @IsOptional()
  ganadoOvino: number;
  @IsBoolean()
  @IsOptional()
  isGanadoCaprino: boolean;
  @IsNumber()
  @IsOptional()
  ganadoCaprino: number;
  @IsBoolean()
  @IsOptional()
  isGanadoCaballar: boolean;
  @IsNumber()
  @IsOptional()
  ganadoCaballar: number;
  @IsBoolean()
  @IsOptional()
  isGanadoMular: boolean;
  @IsNumber()
  @IsOptional()
  ganadoMular: number;
  @IsBoolean()
  @IsOptional()
  isAsnos: boolean;
  @IsNumber()
  @IsOptional()
  ganadoAsnos: number;
  @IsBoolean()
  @IsOptional()
  isColmenasAbejasMeliferas: boolean;
  @IsNumber()
  @IsOptional()
  colmenasAbejasMeliferas: number;
  @IsBoolean()
  @IsOptional()
  isColmenasAbejasMeliponas: boolean;
  @IsNumber()
  @IsOptional()
  colmenasAbejasMeliponas: number;
  @IsBoolean()
  @IsOptional()
  isAlpacas: boolean;
  @IsNumber()
  @IsOptional()
  alpacas: number;
  @IsBoolean()
  @IsOptional()
  isLlamas: boolean;
  @IsNumber()
  @IsOptional()
  llamas: number;
  @IsBoolean()
  @IsOptional()
  isCuyes: boolean;
  @IsNumber()
  @IsOptional()
  cuyes: number;
  @IsBoolean()
  @IsOptional()
  isConejos: boolean;
  @IsNumber()
  @IsOptional()
  conejos: number;
  @IsBoolean()
  @IsOptional()
  isPavos: boolean;
  @IsNumber()
  @IsOptional()
  pavos: number;
  @IsBoolean()
  @IsOptional()
  isAvestruces: boolean;
  @IsNumber()
  @IsOptional()
  avestruces: number;
  @IsBoolean()
  @IsOptional()
  isCodornices: boolean;
  @IsNumber()
  @IsOptional()
  codornices: number;
  @IsBoolean()
  @IsOptional()
  isPatos: boolean;
  @IsNumber()
  @IsOptional()
  patos: number;
  @IsBoolean()
  @IsOptional()
  isOtrasEspecies: boolean;
  @IsString()
  @IsOptional()
  otraEspecieNombre: string;
  @IsNumber()
  @IsOptional()
  otrasEspecies: number;
}
