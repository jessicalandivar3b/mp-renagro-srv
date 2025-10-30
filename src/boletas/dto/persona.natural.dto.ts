import { IsOptional, IsString } from 'class-validator';

export class PersonaNaturalDto {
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
}
