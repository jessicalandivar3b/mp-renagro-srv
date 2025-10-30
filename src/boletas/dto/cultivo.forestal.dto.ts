import {
  IsNumber,
  IsOptional,
  IsString
} from 'class-validator';

export class CultivoForestalDto {
  @IsNumber()
  id: number;
  @IsString()
  @IsOptional()
  nombreEspecieForestal: string;
  @IsString()
  @IsOptional()
  otroNombreEspecieForestal: string;
  @IsNumber()
  @IsOptional()
  edadEspecieForestal: number;
  @IsNumber()
  @IsOptional()
  superficiePlantada: number;
  @IsString()
  @IsOptional()
  superficiePlantadaUnidad: string;
  @IsString()
  @IsOptional()
  principalDestinoDeUso: string;
}
