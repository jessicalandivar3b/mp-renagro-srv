import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class PersonaDto {
  @IsNumber()
  @IsOptional()
  id: number
  @IsBoolean()
  @IsOptional()
  isPersonaNatural: boolean;
  @IsString()
  @IsOptional()
  primerNombre: string;
  @IsString()
  @IsOptional()
  segundoNombre: string;
  @IsString()
  @IsOptional()
  primerApellido: string;
  @IsString()
  @IsOptional()
  segundoApellido: string;
  @IsBoolean()
  @IsOptional()
  isPersonaJuridica: boolean;
  @IsString()
  @IsOptional()
  razonSocial: string;
  @IsString()
  @IsOptional()
  tipoIdentificacion: string;
  @IsString()
  @IsOptional()
  identificacion: string;

  constructor(partial: Partial<PersonaDto>) {
    Object.assign(this, partial);
  }
}
