import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString
} from 'class-validator';

export class PecuarioBovinoDto {
  @IsNumber()
  @IsOptional()
  id: number;
  @IsBoolean()
  @IsOptional()
  isBovinoRegistroProduccion: boolean;
  @IsNumber()
  @IsOptional()
  terneros: number;
  @IsNumber()
  @IsOptional()
  toretes: number;
  @IsNumber()
  @IsOptional()
  toros: number;
  @IsNumber()
  @IsOptional()
  subtotalMachos: number;
  @IsNumber()
  @IsOptional()
  terneras: number;
  @IsNumber()
  @IsOptional()
  vaconas: number;
  @IsNumber()
  @IsOptional()
  vacasEnProduccion: number;
  @IsNumber()
  @IsOptional()
  vacasSecas: number;
  @IsNumber()
  @IsOptional()
  subtotalHembras: number;
  @IsNumber()
  @IsOptional()
  totalGanado: number;
  @IsNumber()
  @IsOptional()
  propositoParaLechePropio: number;
  @IsNumber()
  @IsOptional()
  propositoParaCarnePropio: number;
  @IsNumber()
  @IsOptional()
  doblePropositoPropio: number;
  @IsNumber()
  @IsOptional()
  subtotalPropio: number;
  @IsNumber()
  @IsOptional()
  propositoParaLecheAjeno: number;
  @IsNumber()
  @IsOptional()
  propositoParaCarneAjeno: number;
  @IsNumber()
  @IsOptional()
  doblePropositoAjeno: number;
  @IsNumber()
  @IsOptional()
  subtotalAjenos: number;
  @IsNumber()
  @IsOptional()
  noSabeProposito: number;
  @IsNumber()
  @IsOptional()
  totalGanadoProposito: number;
  @IsBoolean()
  @IsOptional()
  isVacaOrdeniadaAyer: boolean;
  @IsNumber()
  @IsOptional()
  litrosLecheObtenido: number;
  @IsString()
  @IsOptional()
  principalFormaReproduccion: string;
  @IsBoolean()
  @IsOptional()
  isVacunaBrucelosis: boolean;
  @IsBoolean()
  @IsOptional()
  isVacunaCarbunco: boolean;
  @IsBoolean()
  @IsOptional()
  isVacunaFiebreAftosa: boolean;
  @IsBoolean()
  @IsOptional()
  isVacunaIBR: boolean;
  @IsBoolean()
  @IsOptional()
  isVacunaPapilomatosisBovina: boolean;
  @IsBoolean()
  @IsOptional()
  isNingunaVacuna: boolean;
  @IsBoolean()
  @IsOptional()
  isNoSabeVacuna: boolean;
  @IsBoolean()
  @IsOptional()
  isOtraVacuna: boolean;
  @IsString()
  @IsOptional()
  otraVacuna: string;
  @IsString()
  @IsOptional()
  principalProduccionGanado: string;
  @IsString()
  @IsOptional()
  ordeniadora: string;
  @IsString()
  @IsOptional()
  tanqueEnfriamiento: string;
  @IsBoolean()
  @IsOptional()
  isDescansoAlimentoBovino: boolean;
  @IsNumber()
  @IsOptional()
  numeroGalpones: number;
  @IsNumber()
  @IsOptional()
  capacidadTotalExplotacion: number;
}
