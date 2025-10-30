import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class ConsultaDto {
  @ApiProperty({ description: 'codigo de la parroquia' })
  @IsString()
  valParroquia: number;

  @ApiProperty({ description: 'ID del indicador' })
  @IsNumber()
  indId: number;

  @ApiProperty({ description: 'Nombre del indicador' })
  @IsString()
  indNombre: string;

  @ApiProperty({ description: 'Tipo de indicador' })
  @IsString()
  indTipo: string;

  @ApiProperty({ description: 'Origen del indicador' })
  @IsString()
  indOrigen: string;

  @ApiProperty({ description: 'Valor del indicador' })
  @IsNumber()
  valValor: number;

  @ApiProperty({ description: 'Valor del complementario minimo' })
  @IsNumber()
  valValorUno: number;

  @ApiProperty({ description: 'Valor del complementario maximo' })
  @IsNumber()
  valValorDos: number;

  @ApiProperty({ description: 'Categoría del valor' })
  @IsString()
  valCategoria: string;

  @ApiProperty({ description: 'Código DPA de la provincia' })
  @IsString()
  provinciaDpa: string;

  @ApiProperty({ description: 'Nombre de la provincia' })
  @IsString()
  provinciaNombre: string;

  @ApiProperty({ description: 'Código DPA del cantón' })
  @IsString()
  cantonDpa: string;

  @ApiProperty({ description: 'Nombre del cantón' })
  @IsString()
  cantonNombre: string;

  @ApiProperty({ description: 'Código DPA de la parroquia' })
  @IsString()
  parroquiaDpa: string;

  @ApiProperty({ description: 'Nombre de la parroquia' })
  @IsString()
  parroquiaNombre: string;
}