import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';
import { IsAlfanumerico } from 'anotaciones/isAlfanumerico';
import { IsCatalogo } from 'anotaciones/isCatalogo';
import { IsTexto } from 'anotaciones/isTexto';

export class PersonaDto {
  isPersonaNatural: boolean;
  primerNombre: string;
  segundoNombre: string;
  primerApellido: string;
  segundoApellido: string;
  isPersonaJuridica: boolean;
  razonSocial: string;
  tipoIdentificacion: string;
  identificacion: string;
}
