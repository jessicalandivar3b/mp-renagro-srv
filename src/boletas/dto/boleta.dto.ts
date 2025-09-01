import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { IsAlfanumerico } from 'anotaciones/isAlfanumerico';
import { IsCatalogo } from 'anotaciones/isCatalogo';
import { IsNumero } from 'anotaciones/isNumero';
import { IsNumeroContacto } from 'anotaciones/isNumeroContacto';
import { IsTexto } from 'anotaciones/isTexto';
import { IsTextoNumero } from 'anotaciones/isTextoNumero';
import { Parametros } from 'utils/parametros';
import { MiembroHogarDto } from './miembro.hogar.dto';
import { PecuarioBovinoDto } from './pecuarioBovino.dto';
import { PecuarioOtroDto } from './pecuarioOtro.dto';
import { PecuarioPolloDto } from './pecuarioPollo.dto';
import { PecuarioPorcinoDto } from './pecuarioPorcino.dto';
import { PersonaDto } from './persona.dto';
import { PersonaNaturalDto } from './persona.natural.dto';
import { TerrenoDto } from './terreno.dto';

export class BoletaDto {
 /*@ApiProperty({ title: 'Id', description: 'string' })
  @IsNumero(0)
  id: number;*/

  @ApiProperty({ title: 'Id Boleta Levanta ', description: 'string' })
  @IsString()
  //@IsRequiredOK()
  idLevanta: string;

  @ApiProperty({
    title: 'Estado Boleta ',
    description: 'string',
  })
  @IsString()
  @IsTexto()
  @IsOptional()
  estadoBoleta: string;

  @ApiProperty({ title: '1.1.1 Provincia ', description: ' catalogo:PROV ' })
  @IsString()
  @IsCatalogo('PROV')
  @IsOptional()
  provincia: string;

  @ApiProperty({ title: '1.1.2 Cantón ', description: ' catalogo:CANT ' })
  @IsString()
  @IsCatalogo('CANT')
  @IsOptional()
  canton: string;

  @ApiProperty({ title: '1.1.3 Parroquia ', description: ' catalogo:PARR ' })
  @IsString()
  @IsCatalogo('PARR')
  @IsOptional()
  parroquia: string;

  /*@ApiProperty({
    title: '1.1.4 Sector muestreo ',
    description: 'string',
    maximum: 32,
  })
  @MaxLength(32)
  @IsString()
  @IsAlfanumerico()
  @IsOptional()
  sectorMuestreo: string;

  @ApiProperty({
    title: '1.1.5 Polígono ',
    description: 'number decimales:0',
    minimum: 1,
    maximum: 999,
  })
  @Min(1)
  @Max(999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  poligono: number;*/

  @ApiProperty({
    title: '1.1.6 Número UPA ',
    description: 'number decimales:0',
    minimum: 1,
    maximum: 999,
  })
  @Min(1)
  @Max(999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  numeroUPA: number;

  /*@ApiProperty({
    title: '1.1.7 Código encuestador/a ',
    description: 'number decimales:0',
    minimum: 1,
    maximum: 999,
  })
  @Min(1)
  @Max(999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  codigoEncuestador: number;

  @ApiProperty({
    title: '1.1.8 Número de boleta ',
    description: 'number decimales:0',
    minimum: 1,
    maximum: 999,
  })
  @Min(1)
  @Max(999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  numeroBoleta: number;*/

  @ApiProperty({
    title: '1.1.9 Codigo UPA ',
    description: 'string',
    maximum: 18,
  })
  @MaxLength(18)
  @IsString()
  @IsAlfanumerico()
  @IsOptional()
  codigoUPA: string;

  /*@ApiProperty({
    title:
      '1.2.1 ¿El terreno a ser encuestado tiene evidencias de uso con fines agrícolas, pecuarios, apícolas, silvícolas y/o fungicultura? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isUsoDeSuelo: boolean;

  @ApiProperty({
    title:
      '1.2.1 ¿El terreno a ser encuestado tiene evidencias de uso con fines agrícolas, pecuarios, apícolas, solvícolas y/o fungicultutra?',
    type: [TerrenoDto],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TerrenoDto)
  @IsOptional()
  //@IsTerrenoOK()
  terrenos: Array<TerrenoDto>;*/

  /* CAP 02 */
  /*@ApiProperty({
    title: '2.1 Nombre de la persona productora',
    type: PersonaDto,
  })
  @ValidateNested()
  @Type(() => PersonaDto)
  @IsOptional()
  personaProductora: PersonaDto;

  @ApiProperty({
    title: '2.3.1 La persona productora (PP) vive en alguno de los terrenos ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isViveTerrenoEntrevista: boolean;

  @ApiProperty({
    title: '2.3.1.2.1 Provincia ',
    description: ' catalogo:PROV ',
  })
  @IsString()
  @IsCatalogo('PROV')
  @IsOptional()
  provinciaVive: string;

  @ApiProperty({ title: '2.3.1.2.2 Cantón ', description: ' catalogo:CANT ' })
  @IsString()
  @IsCatalogo('CANT')
  @IsOptional()
  cantonVive: string;

  @ApiProperty({
    title: '2.3.1.2.3 Parroquia ',
    description: ' catalogo:PARR ',
  })
  @IsString()
  @IsCatalogo('PARR')
  @IsOptional()
  parroquiaVive: string;*/

  @ApiProperty({
    title:
      '2.3.1.2.4 Distancia del terreno principal al domicilio(kilómetros) ',
    description: 'number decimales:2',
    minimum: 0.01,
    maximum: 999.99,
  })
  @Min(0.01)
  @Max(999.99)
  @IsNumber()
  @IsNumero(2)
  @IsOptional()
  distanciaAlDomicilio: number;

  /*@ApiProperty({
    title: '2.4.1.1.1 Tiene teléfono convencional? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isTelefonoConvencional: boolean;

  @ApiProperty({
    title: '2.4.1.1.2 Teléfono convencional ',
    description: 'string',
    maximum: 9,
  })
  @MaxLength(9)
  @IsString()
  @IsOptional()
  @IsNumeroContacto('0')
  @IsTextoNumero()
  telefonoConvencional: string;

  @ApiProperty({
    title: '2.4.1.2.1 Tiene teléfono celular? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isTelefonoCelular: boolean;

  @ApiProperty({
    title: '2.4.1.2.2 Teléfono celular ',
    description: 'string',
    maximum: 10,
  })
  @MaxLength(10)
  @IsString()
  @IsOptional()
  @IsNumeroContacto('09')
  @IsTextoNumero()
  telefonoCelular: string;

  @ApiProperty({
    title: '2.4.1.3.1 Correo electrónico ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isDireccionEmail: boolean;

  @ApiProperty({
    title: '2.4.1.3.2 Tiene correo electrónico ',
    description: 'string',
  })
  @IsString()
  @IsOptional()
  @IsEmail()
  direccionEmail: string;

  @ApiProperty({ title: '2.4.1.4 Internet ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isInternet: boolean;

  @ApiProperty({ title: '2.4.1.5 Computadora ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isComputadora: boolean;

  @ApiProperty({
    title: '2.5.1.1 Servicio higiénico o escusado ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isServicioHigienico: boolean;*/

  @ApiProperty({ title: '2.5.1.2 Agua por tubería ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isAguaPorTuberia: boolean;

  /*@ApiProperty({
    title: '2.5.1.3 Agua por otros medios (tanquero, lluvia, río, etc.) ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isAguaOtroMedio: boolean;

  @ApiProperty({
    title: '2.5.1.4 Energía eléctrica - red pública (medidor propio) ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isEnergiaElectrica: boolean;

  @ApiProperty({ title: '2.6.1.1 Asistencia técnica ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isAsistenciaTecnica: boolean;

  @ApiProperty({
    title: '2.6.1.2 Legalización de tierras ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isLegalizacionTierra: boolean;

  @ApiProperty({
    title: '2.6.1.3 Asesoramiento técnico ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isAsesoramientoTecnico: boolean;

  @ApiProperty({ title: '2.6.1.4 Kits agrícolas ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isKitAgricola: boolean;*/

  @ApiProperty({
    title: '2.6.1.5 Campañas vacunación (Agrocalidad) ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isVacunaAgrocalidad: boolean;

  /*@ApiProperty({ title: '2.6.1.6 Acceso a riego ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isAccesoRiego: boolean;

  @ApiProperty({
    title: '2.6.1.7 Registro Agricultura Familiar y Campesina ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isAgriculturaFamiliarCamp: boolean;*/

  @ApiProperty({ title: '2.6.1.8 Maquinaria ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isMaquinaria: boolean;

  @ApiProperty({ title: '2.6.1.9 Infraestructura ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isInfraestructura: boolean;

 /* @ApiProperty({
    title: '2.6.1.10 Espacios comercializar (fìsicos o virtuales) ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isEspacioComercio: boolean;

  @ApiProperty({ title: '2.6.1.11 Crédito ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isCredito: boolean;

  @ApiProperty({ title: '2.6.1.12 Otro ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isOtroBeneficioEstado: boolean;

  @ApiProperty({
    title: '2.6.1.12.1 Otro Especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  otroBeneficioEstado: string;

  @ApiProperty({ title: '2.6.1.13 Ninguno ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isNinguno: boolean;

  @ApiProperty({
    title:
      '2.7.1 ¿La persona productora pertenece a alguna cooperativa o asociación con fines agropecuarios? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isPerteneceAsociacionCoop: boolean;

  @ApiProperty({
    title: '2.7.2 En caso de una respuesta afirmativa indique: ',
    description: ' catalogo:469 ',
  })
  @IsString()
  @IsCatalogo('469')
  @IsOptional()
  tipoDeMiembro: string;

  @ApiProperty({
    title: '2.7.2.1 Nombre cooperativa o asociación ',
    description: 'string',
    maximum: Parametros.MAX_LENGTH_GENERICO,
  })
  @MaxLength(Parametros.MAX_LENGTH_GENERICO)
  @IsString()
  @IsAlfanumerico()
  @IsOptional()
  nombreAsociacionCoop: string;

  @ApiProperty({
    title: '2.7.3 En caso de una respuesta negativa, indique la razón: ',
    description: ' catalogo:516 ',
  })
  @IsString()
  @IsCatalogo('516')
  @IsOptional()
  respuestaNegativaMiembro: string;

  @ApiProperty({ title: '3.2.7.1 Motosierra. ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  motosierra: string;

  @ApiProperty({
    title: '3.2.7.2 Tractor forestal (skidder). ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  tractorForestal: string;

  @ApiProperty({
    title: '3.2.7.3 Empacadora forestal (pack a back). ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  empacadoraForestal: string;

  @ApiProperty({ title: '3.2.7.4 Otros ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  otroMaquinariaEquipoAcceso: string;

  @ApiProperty({
    title: '3.2.7.5 Otra maquinaria equipo nombre ',
    description: 'string',
    maximum: Parametros.MAX_LENGTH_GENERICO,
  })
  @MaxLength(Parametros.MAX_LENGTH_GENERICO)
  @IsString()
  @IsTexto()
  @IsOptional()
  otroMaquinariaEquipo: string;

  @ApiProperty({
    title:
      '4.1.1 Al día de HOY, ¿existen animales, infraestructura o equipos pecuarios en los terrenos que corresponden a esta entrevista? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isPecuarioEnTerreno: boolean;

  @ApiProperty({
    title:
      '4.2.1 Al dia de HOY, ¿existe ganado bovino en los terrenos que corresponden a esta entrevista? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isBovinoEnTerreno: boolean;

  @ApiProperty({
    title: '4.2 Ganado bovino',
    type: PecuarioBovinoDto,
  })
  @ValidateNested()
  @IsOptional()
  @Type(() => PecuarioBovinoDto)
  bovino: PecuarioBovinoDto;

  @ApiProperty({
    title:
      '4.3.1 Al día de HOY, ¿existe ganado porcino en los terrenos que corresponden a esta entrevista? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isExisteGanadoPorcino: boolean;

  @ApiProperty({
    title: '4.3 Ganado porcino',
    type: PecuarioPorcinoDto,
  })
  @ValidateNested()
  @Type(() => PecuarioPorcinoDto)
  @IsOptional()
  porcino: PecuarioPorcinoDto;

  @ApiProperty({
    title:
      '4.4.1 Al día de HOY, ¿la persona productora (PP) posee pollos de traspatio o de plantel? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isPoseePollo: boolean;

  @ApiProperty({
    title: '4.4 Pollos',
    type: PecuarioPolloDto,
  })
  @ValidateNested()
  @Type(() => PecuarioPolloDto)
  @IsOptional()
  pollo: PecuarioPolloDto;

  @ApiProperty({
    title: '4.5 Otras Especies',
    type: PecuarioOtroDto,
  })
  @ValidateNested()
  @Type(() => PecuarioOtroDto)
  @IsOptional()
  pecuarioOtro: PecuarioOtroDto;

  @ApiProperty({
    title:
      '5.1.1.1 Incorporación de abonos orgánicos (compost, guano, rastrojos, abonos verdes, etc.) ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isIncorporaAbono: boolean;

  @ApiProperty({
    title: '5.1.1.2 Evitar erosión (terrazas, labranza mínima, labranza cero) ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isEvitaErosion: boolean;

  @ApiProperty({
    title: '5.1.1.3 Rotación de cultivos ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isRotaCultivo: boolean;

  @ApiProperty({
    title: '5.1.1.4 Pastoreo rotativo (solo si hay especies pecuarias) ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isPastoreoRotativo: boolean;

  @ApiProperty({
    title: '5.1.1.5 No realizó o no realiza ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isNoRealizaMejora: boolean;

  @ApiProperty({
    title: '5.1.1.6 Otra Practica Mejora ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isOtraPracticaMejora: boolean;

  @ApiProperty({
    title: '5.1.1.6.1 Otro especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  otraPracticaMejora: string;

  @ApiProperty({
    title:
      '5.1.2 En el año anterior, ¿cómo manejó o trató principalmente los residuos de animales (estiércol, orina)? ',
    description: ' catalogo:517 ',
  })
  @IsString()
  @IsCatalogo('517')
  @IsOptional()
  manejoResiduoAnimal: string;

  @ApiProperty({
    title: '5.1.2.1 Otra manejo residuo animal especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  otroManejoResiduoAnimal: string;

  @ApiProperty({
    title:
      '5.1.3 En el año anterior, ¿cuál fue el principal manejo que realizó con los residuos  agrícolas que se generaron en los terrenos en a esta entrevista? ',
    description: ' catalogo:518 ',
  })
  @IsString()
  @IsCatalogo('518')
  @IsOptional()
  manejoResiduoAgricola: string;

  @ApiProperty({
    title: '5.1.3.1 Otra manejo residuo agricola (rastrojo) especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  otroManejoResiduoAgricola: string;

  @ApiProperty({
    title:
      '5.1.4 En caso de tener agua de riego. En el año anterior, ¿realizó tratamientos de aguas después de utilizarla en sus terrenos? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isTratamientoAgua: boolean;

  @ApiProperty({
    title:
      '5.1.5 En el año anterior, ¿cuál fue el principal manejo que realizó a los envases de los fertilizantes, plaguicidas y medicamentos veterinarios? ',
    description: ' catalogo:519 ',
  })
  @IsString()
  @IsCatalogo('519')
  @IsOptional()
  manejoEnvase: string;

  @ApiProperty({
    title: '5.1.5.1 Otro manejo envase, especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  manejoEnvaseOtro: string;

  @ApiProperty({ title: '6.1.1.1 Bodega ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isBodega: boolean;

  @ApiProperty({ title: '6.1.1.2 Silo ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isSilo: boolean;

  @ApiProperty({ title: '6.1.1.3 Empacadora ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isEmpacador: boolean;

  @ApiProperty({ title: '6.1.1.4 Reservorio ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isReservorio: boolean;

  @ApiProperty({
    title: '6.1.1.5 Cuarto de máquinas para riego ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isCuartoMaquinariaRiego: boolean;

  @ApiProperty({ title: '6.1.1.6 Invernadero ', description: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isInvernadero: boolean;

  @ApiProperty({
    title: '6.1.1.7 Construcciòn secado/fermentado ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isConstruccionSecado: boolean;

  @ApiProperty({
    title: '6.1.1.8 Ninguna Infraestructura ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isInfraestructuraNinguno: boolean;

  @ApiProperty({
    title: '6.1.1.9 Otra infraestructura ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isInfraestructuraOtra: boolean;

  @ApiProperty({
    title: '6.1.1.9.1 Otra Infraestructura especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  infraestructuraOtra: string;

  @ApiProperty({
    title:
      '6.2.1 De los terrenos que corresponden a esta entrevista, ¿al menos uno de ellos accede a riego? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isTerrenoAccedeRiego: boolean;

  @ApiProperty({
    title: '6.2.2 ¿De dónde obtiene el agua para riego? ',
    description: ' catalogo:147 ',
  })
  @IsString()
  @IsCatalogo('147')
  @IsOptional()
  fuenteAguaRiego: string;

  @ApiProperty({
    title: '6.2.3 El agua de riego disponible pertenece a un sistema: ',
    description: ' catalogo:148 ',
  })
  @IsString()
  @IsCatalogo('148')
  @IsOptional()
  sistemaAguaRiego: string;

  @ApiProperty({
    title: '6.3.1.1 Tractor de rueda ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  tractorRueda: string;

  @ApiProperty({
    title: '6.3.1.2 Tractor de jardín ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  tractorJardin: string;

  @ApiProperty({
    title: '6.3.1.3 Tractor de oruga ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  tractorOruga: string;

  @ApiProperty({ title: '6.3.1.4 Motocultor ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  motocultor: string;

  @ApiProperty({
    title: '6.3.1.5 Bomba estacionaria de fumigación ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  bombaEstacionariaFumiga: string;

  @ApiProperty({
    title: '6.3.1.6 Plantas eléctricas o térmicas ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  plantaElectricaTermica: string;

  @ApiProperty({ title: '6.3.1.7 Secadora ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  secadora: string;

  @ApiProperty({ title: '6.3.1.8 Motoguadaña ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  motoguadania: string;*/

  @ApiProperty({ title: '6.3.1.9 Arado ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  arado: string;

  /*@ApiProperty({
    title: '6.3.1.10 Cosechadora ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  cosechadora: string;

  @ApiProperty({ title: '6.3.1.11 Carretón ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  carreton: string;

  @ApiProperty({
    title: '6.3.1.12 Desgranadora ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  desgranadora: string;

  @ApiProperty({ title: '6.3.1.13 Empacadora ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  empacadora: string;

  @ApiProperty({ title: '6.3.1.14 Ensiladora ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  ensiladora: string;

  @ApiProperty({
    title: '6.3.1.15 Enfardadora ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  enfardadora: string;

  @ApiProperty({
    title: '6.3.1.16 Fangueadora ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  fangueadora: string;

  @ApiProperty({
    title: '6.3.1.17 Fertilizadora ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  fertilizadora: string;

  @ApiProperty({ title: '6.3.1.18 Fumigadora ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  fumigadora: string;

  @ApiProperty({ title: '6.3.1.19 Romplow ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  romplow: string;

  @ApiProperty({ title: '6.3.1.20 Rastra ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  rastra: string;

  @ApiProperty({ title: '6.3.1.21 Rotocultor ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  rotocultor: string;

  @ApiProperty({ title: '6.3.1.22 Sembradora ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  sembradora: string;

  @ApiProperty({ title: '6.3.1.23 Segadora ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  segadora: string;

  @ApiProperty({
    title: '6.3.1.24 Subsoladora ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  subsoladora: string;

  @ApiProperty({ title: '6.3.1.25 Surcadora ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  surcadora: string;

  @ApiProperty({ title: '6.3.1.26 Trilladora ', description: ' catalogo:524 ' })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  trilladora: string;

  @ApiProperty({
    title: '6.3.1.27 Bomba de agua ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  bombaAgua: string;

  @ApiProperty({
    title: '6.3.1.28 Bomba de mochila ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  bombaMochila: string;

  @ApiProperty({
    title: '6.3.1.29 Bomba de mochila con motor ',
    description: ' catalogo:524 ',
  })
  @IsString()
  @IsCatalogo('524')
  @IsOptional()
  bombaMochilaMotor: string;*/

  @ApiProperty({
    title: '7.1.1.1.1 Autoconsumo Agrícola ',
    description: ' catalogo:431 ',
  })
  @IsString()
  @IsCatalogo('431')
  @IsOptional()
  autoconsumoAgricola: string;

  /*@ApiProperty({
    title: '7.1.1.1.2 Autoconsumo Bovina ',
    description: ' catalogo:431 ',
  })
  @IsString()
  @IsCatalogo('431')
  @IsOptional()
  autoconsumoBovina: string;

  @ApiProperty({
    title: '7.1.1.1.3 Autoconsumo Porcícola ',
    description: ' catalogo:431 ',
  })
  @IsString()
  @IsCatalogo('431')
  @IsOptional()
  autoconsumoPorcicola: string;

  @ApiProperty({
    title: '7.1.1.1.4 Autoconsumo Avícola ',
    description: ' catalogo:431 ',
  })
  @IsString()
  @IsCatalogo('431')
  @IsOptional()
  autoconsumoAvicola: string;

  @ApiProperty({
    title: '7.1.1.1.5 Autoconsumo Otras aves ',
    description: ' catalogo:431 ',
  })
  @IsString()
  @IsCatalogo('431')
  @IsOptional()
  autoconsumoOtrasAves: string;

  @ApiProperty({
    title: '7.1.1.1.6 Autoconsumo Ovino/Caprino ',
    description: ' catalogo:431 ',
  })
  @IsString()
  @IsCatalogo('431')
  @IsOptional()
  autoconsumoOvinoCaprino: string;

  @ApiProperty({
    title: '7.1.1.1.7 Autoconsumo Cuyes/Conejos ',
    description: ' catalogo:431 ',
  })
  @IsString()
  @IsCatalogo('431')
  @IsOptional()
  autoconsumoCuyesConejos: string;

  @ApiProperty({
    title: '7.1.1.1.8 Autoconsumo Apicola ',
    description: ' catalogo:431 ',
  })
  @IsString()
  @IsCatalogo('431')
  @IsOptional()
  autoconsumoApicola: string;

  @ApiProperty({
    title: '7.1.1.1.9 Autoconsumo Forestal ',
    description: ' catalogo:431 ',
  })
  @IsString()
  @IsCatalogo('431')
  @IsOptional()
  autoconsumoForestal: string;

  @ApiProperty({
    title: '7.1.1.2.1 Comprador Agrícola ',
    description: ' catalogo:145 ',
  })
  @IsString()
  @IsCatalogo('145')
  @IsOptional()
  compradorAgricola: string;

  @ApiProperty({
    title: '7.1.1.2.2 Comprador Bovina ',
    description: ' catalogo:145 ',
  })
  @IsString()
  @IsCatalogo('145')
  @IsOptional()
  compradorBovina: string;

  @ApiProperty({
    title: '7.1.1.2.3 Comprador Porcícola ',
    description: ' catalogo:145 ',
  })
  @IsString()
  @IsCatalogo('145')
  @IsOptional()
  compradorPorcicola: string;

  @ApiProperty({
    title: '7.1.1.2.4 Comprador Avícola ',
    description: ' catalogo:145 ',
  })
  @IsString()
  @IsCatalogo('145')
  @IsOptional()
  compradorAvicola: string;

  @ApiProperty({
    title: '7.1.1.2.5 Comprador Otras aves ',
    description: ' catalogo:145 ',
  })
  @IsString()
  @IsCatalogo('145')
  @IsOptional()
  compradorOtrasAves: string;

  @ApiProperty({
    title: '7.1.1.2.6 Comprador Ovino/Caprino ',
    description: ' catalogo:145 ',
  })
  @IsString()
  @IsCatalogo('145')
  @IsOptional()
  compradorOvinoCaprino: string;

  @ApiProperty({
    title: '7.1.1.2.7 Comprador Cuyes/Conejos ',
    description: ' catalogo:145 ',
  })
  @IsString()
  @IsCatalogo('145')
  @IsOptional()
  compradorCuyesConejos: string;

  @ApiProperty({
    title: '7.1.1.2.8 Comprador Apicola ',
    description: ' catalogo:145 ',
  })
  @IsString()
  @IsCatalogo('145')
  @IsOptional()
  compradorApicola: string;

  @ApiProperty({
    title: '7.1.1.2.9 Comprador Forestal ',
    description: ' catalogo:145 ',
  })
  @IsString()
  @IsCatalogo('145')
  @IsOptional()
  compradorForestal: string;*/

  @ApiProperty({
    title: '7.1.1.3.1 Sitio Agrícola ',
    description: ' catalogo:234 ',
  })
  @IsString()
  @IsCatalogo('234')
  @IsOptional()
  sitioAgricola: string;

  /*@ApiProperty({
    title: '7.1.1.3.2 Sitio Bovina ',
    description: ' catalogo:234 ',
  })
  @IsString()
  @IsCatalogo('234')
  @IsOptional()
  sitioBovina: string;

  @ApiProperty({
    title: '7.1.1.3.3 Sitio Porcícola ',
    description: ' catalogo:234 ',
  })
  @IsString()
  @IsCatalogo('234')
  @IsOptional()
  sitioPorcicola: string;

  @ApiProperty({
    title: '7.1.1.3.4 Sitio Avícola ',
    description: ' catalogo:234 ',
  })
  @IsString()
  @IsCatalogo('234')
  @IsOptional()
  sitioAvicola: string;

  @ApiProperty({
    title: '7.1.1.3.5 Sitio Otras aves ',
    description: ' catalogo:234 ',
  })
  @IsString()
  @IsCatalogo('234')
  @IsOptional()
  sitioOtrasAves: string;

  @ApiProperty({
    title: '7.1.1.3.6 Sitio Ovino/Caprino ',
    description: ' catalogo:234 ',
  })
  @IsString()
  @IsCatalogo('234')
  @IsOptional()
  sitioOvinoCaprino: string;

  @ApiProperty({
    title: '7.1.1.3.7 Sitio Cuyes/Conejos ',
    description: ' catalogo:234 ',
  })
  @IsString()
  @IsCatalogo('234')
  @IsOptional()
  sitioCuyesConejos: string;

  @ApiProperty({
    title: '7.1.1.3.8 Sitio Apicola ',
    description: ' catalogo:234 ',
  })
  @IsString()
  @IsCatalogo('234')
  @IsOptional()
  sitioApicola: string;

  @ApiProperty({
    title: '7.1.1.3.9 Sitio Forestal ',
    description: ' catalogo:234 ',
  })
  @IsString()
  @IsCatalogo('234')
  @IsOptional()
  sitioForestal: string;

  @ApiProperty({
    title:
      '7.2.1 Durante el último año, ¿la persona productora (PP) recibió algún tipo de extensión agropecuaria? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isExtensionAgropecuaria: boolean;

  @ApiProperty({
    title:
      '7.2.1.1 Durante el último año, ¿cual considera la principal extensión agrícola recibida? ',
    description: ' catalogo:444 ',
  })
  @IsString()
  @IsCatalogo('444')
  @IsOptional()
  extencionAgricolaRecibida: string;

  @ApiProperty({
    title:
      '7.2.1.2.1 ¿Cuál fue la principal institución de la que recibió la extensión agropecuaria? ',
    description: ' catalogo:190 ',
  })
  @IsString()
  @IsCatalogo('190')
  @IsOptional()
  extencionAgricolaInstitucion: string;

  @ApiProperty({
    title: '7.2.1.2.2 Otra institucion especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  otraExtencionAgricolaInstitucion: string;

  @ApiProperty({
    title:
      '7.2.2 Para extensión rural, seleccione el tema de mayor necesidad de conocimientos. ',
    description: ' catalogo:464 ',
  })
  @IsString()
  @IsCatalogo('464')
  @IsOptional()
  necesidadConocimientos: string;

  @ApiProperty({
    title: '7.2.2.1 Otra mayor nesesidad especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  otraNecesidadConocimientos: string;

  @ApiProperty({
    title:
      '7.3.1 Durante el último año, ¿se realizó alguna gestión para obtener un FINANCIAMIENTO (préstamo o crédito) para la actividad agrícola, apícola, silvícola, fungicultura, pecuaria o forestal para los terrenos de esta entrevista? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isGestionFinanciamiento: boolean;

  @ApiProperty({
    title: '7.3.1.1 ¿Obtuvo el préstamo que gestiónó? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isPrestamoGestiono: boolean;

  @ApiProperty({
    title: '7.3.1.1.1 ¿Quién obtuvo el préstamo? ',
    description: ' catalogo:520 ',
  })
  @IsString()
  @IsCatalogo('520')
  @IsOptional()
  prestamoPersona: string;

  @ApiProperty({
    title: '7.3.1.1.2 ¿Cuál fue la principal fuente de préstamo? ',
    description: ' catalogo:187 ',
  })
  @IsString()
  @IsCatalogo('187')
  @IsOptional()
  prestamoFuente: string;

  @ApiProperty({
    title: '7.3.1.1.2.1 Otra fuente, especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  otroPrestamoFuente: string;

  @ApiProperty({
    title: '7.3.1.1.3.1 ¿El préstamo lo solicitó PRINCIPALMENTE para? ',
    description: ' catalogo:432 ',
  })
  @IsString()
  @IsCatalogo('432')
  @IsOptional()
  prestamoDestino: string;

  @ApiProperty({
    title: '7.3.1.1.3.2 Otro especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  otroPrestamoDestino: string;

  @ApiProperty({
    title: '7.3.1.1.4 ¿Cuál fue la razón por la que no le dieron el préstamo? ',
    description: ' catalogo:456 ',
  })
  @IsString()
  @IsCatalogo('456')
  @IsOptional()
  prestamoNegacion: string;

  @ApiProperty({
    title: '7.3.1.1.4.1 Otra razon, especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  otroPrestamoNegacion: string;

  @ApiProperty({
    title:
      '7.3.1.2 ¿Cuál fue la razón principal por la que no gestionó un préstamo? ',
    description: ' catalogo:188 ',
  })
  @IsString()
  @IsCatalogo('188')
  @IsOptional()
  prestamoRazonNoGestiono: string;

  @ApiProperty({
    title: '7.3.1.2.1 Otra razon especifique ',
    description: 'string',
    maximum: 50,
  })
  @MaxLength(50)
  @IsString()
  @IsTexto()
  @IsOptional()
  otraRazonNoGestionoPrestamo: string;

  @ApiProperty({
    title: '8.1.1.1 HOMBRES Numero de personas ',
    description: 'number decimales:0',
    minimum: 0,
    maximum: 999,
  })
  @Min(0)
  @Max(999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  permanenteHombreNumero: number;

  @ApiProperty({
    title: '8.1.1.1.1 HOMBRES Salario promedio por un mes de trabajo ',
    description: 'number decimales:0',
    minimum: 1,
    maximum: 9999,
  })
  @Min(1)
  @Max(9999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  permanenteHombreSalario: number;

  @ApiProperty({
    title: '8.1.1.2 MUJERES Numero de personas ',
    description: 'number decimales:0',
    minimum: 0,
    maximum: 999,
  })
  @Min(0)
  @Max(999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  permanenteMujerNumero: number;

  @ApiProperty({
    title: '8.1.1.2.1 MUJERES Salario promedio por un mes de trabajo ',
    description: 'number decimales:0',
    minimum: 1,
    maximum: 9999,
  })
  @Min(1)
  @Max(9999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  permanenteMujerSalario: number;

  @ApiProperty({
    title: '8.1.2.1 Hombres Numero de personas ',
    description: 'number decimales:0',
    minimum: 0,
    maximum: 999,
  })
  @Min(0)
  @Max(999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  ocasionalHombreNumero: number;

  @ApiProperty({
    title: '8.1.2.1.1 Hombres  ¿El pago fue en efectivo? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isHombrePagoEfectivo: boolean;

  @ApiProperty({
    title:
      '8.1.2.1.1.1 Hombres Salario promedio por una jornada de trabajo ocasional ',
    description: 'number decimales:0',
    minimum: 1,
    maximum: 9999,
  })
  @Min(1)
  @Max(9999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  ocacionalHombreSalario: number;

  @ApiProperty({
    title: '8.1.2.2 Mujeres Numero de personas ',
    description: 'number decimales:0',
    minimum: 0,
    maximum: 999,
  })
  @Min(0)
  @Max(999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  ocasionalMujerNumero: number;

  @ApiProperty({
    title: '8.1.2.2.1 Mujeres  ¿El pago fue en efectivo? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isMujerPagoEfectivo: boolean;

  @ApiProperty({
    title:
      '8.1.2.2.1.1 Mujeres Salario promedio por una jornada de trabajo ocasional ',
    description: 'number decimales:0',
    minimum: 1,
    maximum: 9999,
  })
  @Min(1)
  @Max(9999)
  @IsNumber()
  @IsNumero(0)
  @IsOptional()
  ocacionalMujerSalario: number;

  @ApiProperty({
    title:
      '8.2 Información de los miembros del hogar de la persona productora.',
    type: [MiembroHogarDto],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MiembroHogarDto)
  @IsOptional()
  miembroHogar: Array<MiembroHogarDto>;

  @ApiProperty({
    title: '9.1.1 ¿La persona productora fue quien entregó la información? ',
    description: 'boolean',
  })
  @IsBoolean()
  @IsOptional()
  isInformanteProductor: boolean;

  @ApiProperty({
    title: '9.1.2  Indicar el nombre de la persona que entregó la información',
    type: PersonaNaturalDto,
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => PersonaNaturalDto)
  personaInformante: PersonaNaturalDto;

  @ApiProperty({
    title: '9.1.3 Indicar el número telefónico celular: ',
    description: 'string',
    maximum: 10,
  })
  @MaxLength(10)
  @IsString()
  @IsOptional()
  @IsNumeroContacto('0')
  @IsTextoNumero()
  informanteTelefono: string;

  @ApiProperty({
    title:
      '9.1.4 ¿Cuál es la relación del informante calificado con la persona productora?. ',
    description: ' catalogo:192 ',
  })
  @IsString()
  @IsCatalogo('192')
  @IsOptional()
  informanteRelacion: string;*/

  @ApiProperty({
    title: '11.1 Longitud ',
    description: 'number decimales:' + Parametros.MAX_DECIMAL_COORDENADA,
  })
  @IsNumber()
  @IsNumero(Parametros.MAX_DECIMAL_COORDENADA)
  @IsOptional()
  longitud: number;

  @ApiProperty({
    title: '11.2 Latitud ',
    description: 'number decimales:' + Parametros.MAX_DECIMAL_COORDENADA,
  })
  @IsNumber()
  @IsNumero(Parametros.MAX_DECIMAL_COORDENADA)
  @IsOptional()
  latitud: number;

  /*@ApiProperty({
    title: '11.3 Altitud ',
    description: 'number decimales:' + Parametros.MAX_DECIMAL_COORDENADA,
    minimum: 0,
    maximum: 4500,
  })
  @Min(0)
  @Max(4500)
  @IsNumber()
  @IsNumero(Parametros.MAX_DECIMAL_COORDENADA)
  @IsOptional()
  altitud: number;*/
}
