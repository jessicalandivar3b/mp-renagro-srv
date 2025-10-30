import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested
} from 'class-validator';
import { MiembroHogarDto } from './miembro.hogar.dto';
import { PecuarioBovinoDto } from './pecuarioBovino.dto';
import { PecuarioOtroDto } from './pecuarioOtro.dto';
import { PecuarioPolloDto } from './pecuarioPollo.dto';
import { PecuarioPorcinoDto } from './pecuarioPorcino.dto';
import { PersonaDto } from './persona.dto';
import { PersonaNaturalDto } from './persona.natural.dto';
import { TerrenoDto } from './terreno.dto';

export class BoletaDto {
  @IsNumber()
  @IsOptional()
  id: number;
  @IsString()
  @IsOptional()
  idLevanta: string;
  @IsString()
  @IsOptional()
  estadoBoleta: string;
  @IsString()
  @IsOptional()
  provincia: string;
  @IsString()
  @IsOptional()
  canton: string;
  @IsString()
  @IsOptional()
  parroquia: string;
  @IsString()
  @IsOptional()
  sectorMuestreo: string;
  @IsNumber()
  @IsOptional()
  poligono: number;
  @IsNumber()
  @IsOptional()
  numeroUPA: number;
  @IsNumber()
  @IsOptional()
  codigoEncuestador: number;
  @IsNumber()
  @IsOptional()
  numeroBoleta: number;
  @IsString()
  @IsOptional()
  codigoUPA: string;
  @IsBoolean()
  @IsOptional()
  isUsoDeSuelo: boolean;
  @IsArray()
  @IsOptional()
  terrenos: Array<TerrenoDto>;
  @ValidateNested()
  @Type(() => PersonaDto)
  @IsOptional()
  personaProductora: PersonaDto;
  @IsBoolean()
  @IsOptional()
  isViveTerrenoEntrevista: boolean;
  @IsString()
  @IsOptional()
  provinciaVive: string;
  @IsString()
  @IsOptional()
  cantonVive: string;
  @IsString()
  @IsOptional()
  parroquiaVive: string;
  @IsNumber()
  @IsOptional()
  distanciaAlDomicilio: number;
  @IsBoolean()
  @IsOptional()
  isTelefonoConvencional: boolean;
  @IsString()
  @IsOptional()
  telefonoConvencional: string;
  @IsBoolean()
  @IsOptional()
  isTelefonoCelular: boolean;
  @IsString()
  @IsOptional()
  telefonoCelular: string;
  @IsBoolean()
  @IsOptional()
  isDireccionEmail: boolean;
  @IsString()
  @IsOptional()
  direccionEmail: string;
  @IsBoolean()
  @IsOptional()
  isInternet: boolean;
  @IsBoolean()
  @IsOptional()
  isComputadora: boolean;
  @IsBoolean()
  @IsOptional()
  isServicioHigienico: boolean;
  @IsBoolean()
  @IsOptional()
  isAguaPorTuberia: boolean;
  @IsBoolean()
  @IsOptional()
  isAguaOtroMedio: boolean;
  @IsBoolean()
  @IsOptional()
  isEnergiaElectrica: boolean;
  @IsBoolean()
  @IsOptional()
  isAsistenciaTecnica: boolean;
  @IsBoolean()
  @IsOptional()
  isLegalizacionTierra: boolean;
  @IsBoolean()
  @IsOptional()
  isAsesoramientoTecnico: boolean;
  @IsBoolean()
  @IsOptional()
  isKitAgricola: boolean;
  @IsBoolean()
  @IsOptional()
  isVacunaAgrocalidad: boolean;
  @IsBoolean()
  @IsOptional()
  isAccesoRiego: boolean;
  @IsBoolean()
  @IsOptional()
  isAgriculturaFamiliarCamp: boolean;
  @IsBoolean()
  @IsOptional()
  isMaquinaria: boolean;
  @IsBoolean()
  @IsOptional()
  isInfraestructura: boolean;
  @IsBoolean()
  @IsOptional()
  isEspacioComercio: boolean;
  @IsBoolean()
  @IsOptional()
  isCredito: boolean;
  @IsBoolean()
  @IsOptional()
  isOtroBeneficioEstado: boolean;
  @IsString()
  @IsOptional()
  otroBeneficioEstado: string;
  @IsBoolean()
  @IsOptional()
  isNinguno: boolean;
  @IsBoolean()
  @IsOptional()
  isPerteneceAsociacionCoop: boolean;
  @IsString()
  @IsOptional()
  tipoDeMiembro: string;
  @IsString()
  @IsOptional()
  nombreAsociacionCoop: string;
  @IsString()
  @IsOptional()
  respuestaNegativaMiembro: string;
  @IsString()
  @IsOptional()
  motosierra: string;
  @IsString()
  @IsOptional()
  tractorForestal: string;
  @IsString()
  @IsOptional()
  empacadoraForestal: string;
  @IsString()
  @IsOptional()
  otroMaquinariaEquipoAcceso: string;
  @IsString()
  @IsOptional()
  otroMaquinariaEquipo: string;
  @IsBoolean()
  @IsOptional()
  isPecuarioEnTerreno: boolean;
  @IsBoolean()
  @IsOptional()
  isBovinoEnTerreno: boolean;
  @ValidateNested()
  @Type(() => PecuarioBovinoDto)
  @IsOptional()
  bovino: PecuarioBovinoDto;
  @IsBoolean()
  @IsOptional()
  isExisteGanadoPorcino: boolean;
  @ValidateNested()
  @Type(() => PecuarioPorcinoDto)
  @IsOptional()
  porcino: PecuarioPorcinoDto;
  @IsBoolean()
  @IsOptional()
  isPoseePollo: boolean;
  @ValidateNested()
  @Type(() => PecuarioPolloDto)
  @IsOptional()
  pollo: PecuarioPolloDto;
  @ValidateNested()
  @Type(() => PecuarioOtroDto)
  @IsOptional()
  pecuarioOtro: PecuarioOtroDto;
  @IsBoolean()
  @IsOptional()
  isIncorporaAbono: boolean;
  @IsBoolean()
  @IsOptional()
  isEvitaErosion: boolean;
  @IsBoolean()
  @IsOptional()
  isRotaCultivo: boolean;
  @IsBoolean()
  @IsOptional()
  isPastoreoRotativo: boolean;
  @IsBoolean()
  @IsOptional()
  isNoRealizaMejora: boolean;
  @IsBoolean()
  @IsOptional()
  isOtraPracticaMejora: boolean;
  @IsString()
  @IsOptional()
  otraPracticaMejora: string;
  @IsString()
  @IsOptional()
  manejoResiduoAnimal: string;
  @IsString()
  @IsOptional()
  otroManejoResiduoAnimal: string;
  @IsString()
  @IsOptional()
  manejoResiduoAgricola: string;
  @IsString()
  @IsOptional()
  otroManejoResiduoAgricola: string;
  @IsBoolean()
  @IsOptional()
  isTratamientoAgua: boolean;
  @IsString()
  @IsOptional()
  manejoEnvase: string;
  @IsString()
  @IsOptional()
  manejoEnvaseOtro: string;
  @IsBoolean()
  @IsOptional()
  isBodega: boolean;
  @IsBoolean()
  @IsOptional()
  isSilo: boolean;
  @IsBoolean()
  @IsOptional()
  isEmpacador: boolean;
  @IsBoolean()
  @IsOptional()
  isReservorio: boolean;
  @IsBoolean()
  @IsOptional()
  isCuartoMaquinariaRiego: boolean;
  @IsBoolean()
  @IsOptional()
  isInvernadero: boolean;
  @IsBoolean()
  @IsOptional()
  isConstruccionSecado: boolean;
  @IsBoolean()
  @IsOptional()
  isInfraestructuraNinguno: boolean;
  @IsBoolean()
  @IsOptional()
  isInfraestructuraOtra: boolean;
  @IsString()
  @IsOptional()
  infraestructuraOtra: string;
  @IsBoolean()
  @IsOptional()
  isTerrenoAccedeRiego: boolean;
  @IsString()
  @IsOptional()
  fuenteAguaRiego: string;
  @IsString()
  @IsOptional()
  sistemaAguaRiego: string;
  @IsString()
  @IsOptional()
  tractorRueda: string;
  @IsString()
  @IsOptional()
  tractorJardin: string;
  @IsString()
  @IsOptional()
  tractorOruga: string;
  @IsString()
  @IsOptional()
  motocultor: string;
  @IsString()
  @IsOptional()
  bombaEstacionariaFumiga: string;
  @IsString()
  @IsOptional()
  plantaElectricaTermica: string;
  @IsString()
  @IsOptional()
  secadora: string;
  @IsString()
  @IsOptional()
  motoguadania: string;
  @IsString()
  @IsOptional()
  arado: string;
  @IsString()
  @IsOptional()
  cosechadora: string;
  @IsString()
  @IsOptional()
  carreton: string;
  @IsString()
  @IsOptional()
  desgranadora: string;
  @IsString()
  @IsOptional()
  empacadora: string;
  @IsString()
  @IsOptional()
  ensiladora: string;
  @IsString()
  @IsOptional()
  enfardadora: string;
  @IsString()
  @IsOptional()
  fangueadora: string;
  @IsString()
  @IsOptional()
  fertilizadora: string;
  @IsString()
  @IsOptional()
  fumigadora: string;
  @IsString()
  @IsOptional()
  romplow: string;
  @IsString()
  @IsOptional()
  rastra: string;
  @IsString()
  @IsOptional()
  rotocultor: string;
  @IsString()
  @IsOptional()
  sembradora: string;
  @IsString()
  @IsOptional()
  segadora: string;
  @IsString()
  @IsOptional()
  subsoladora: string;
  @IsString()
  @IsOptional()
  surcadora: string;
  @IsString()
  @IsOptional()
  trilladora: string;
  @IsString()
  @IsOptional()
  bombaAgua: string;
  @IsString()
  @IsOptional()
  bombaMochila: string;
  @IsString()
  @IsOptional()
  bombaMochilaMotor: string;
  @IsString()
  @IsOptional()
  autoconsumoAgricola: string;
  @IsString()
  @IsOptional()
  autoconsumoBovina: string;
  @IsString()
  @IsOptional()
  autoconsumoPorcicola: string;
  @IsString()
  @IsOptional()
  autoconsumoAvicola: string;
  @IsString()
  @IsOptional()
  autoconsumoOtrasAves: string;
  @IsString()
  @IsOptional()
  autoconsumoOvinoCaprino: string;
  @IsString()
  @IsOptional()
  autoconsumoCuyesConejos: string;
  @IsString()
  @IsOptional()
  autoconsumoApicola: string;
  @IsString()
  @IsOptional()
  autoconsumoForestal: string;
  @IsString()
  @IsOptional()
  compradorAgricola: string;
  @IsString()
  @IsOptional()
  compradorBovina: string;
  @IsString()
  @IsOptional()
  compradorPorcicola: string;
  @IsString()
  @IsOptional()
  compradorAvicola: string;
  @IsString()
  @IsOptional()
  compradorOtrasAves: string;
  @IsString()
  @IsOptional()
  compradorOvinoCaprino: string;
  @IsString()
  @IsOptional()
  compradorCuyesConejos: string;
  @IsString()
  @IsOptional()
  compradorApicola: string;
  @IsString()
  @IsOptional()
  compradorForestal: string;
  @IsString()
  @IsOptional()
  sitioAgricola: string;
  @IsString()
  @IsOptional()
  sitioBovina: string;
  @IsString()
  @IsOptional()
  sitioPorcicola: string;
  @IsString()
  @IsOptional()
  sitioAvicola: string;
  @IsString()
  @IsOptional()
  sitioOtrasAves: string;
  @IsString()
  @IsOptional()
  sitioOvinoCaprino: string;
  @IsString()
  @IsOptional()
  sitioCuyesConejos: string;
  @IsString()
  @IsOptional()
  sitioApicola: string;
  @IsString()
  @IsOptional()
  sitioForestal: string;
  @IsBoolean()
  @IsOptional()
  isExtensionAgropecuaria: boolean;
  @IsString()
  @IsOptional()
  extencionAgricolaRecibida: string;
  @IsString()
  @IsOptional()
  extencionAgricolaInstitucion: string;
  @IsString()
  @IsOptional()
  otraExtencionAgricolaInstitucion: string;
  @IsString()
  @IsOptional()
  necesidadConocimientos: string;
  @IsString()
  @IsOptional()
  otraNecesidadConocimientos: string;
  @IsBoolean()
  @IsOptional()
  isGestionFinanciamiento: boolean;
  @IsBoolean()
  @IsOptional()
  isPrestamoGestiono: boolean;
  @IsString()
  @IsOptional()
  prestamoPersona: string;
  @IsString()
  @IsOptional()
  prestamoFuente: string;
  @IsString()
  @IsOptional()
  otroPrestamoFuente: string;
  @IsString()
  @IsOptional()
  prestamoDestino: string;
  @IsString()
  @IsOptional()
  otroPrestamoDestino: string;
  @IsString()
  @IsOptional()
  prestamoNegacion: string;
  @IsString()
  @IsOptional()
  otroPrestamoNegacion: string;
  @IsString()
  @IsOptional()
  prestamoRazonNoGestiono: string;
  @IsString()
  @IsOptional()
  otraRazonNoGestionoPrestamo: string;
  @IsNumber()
  @IsOptional()
  permanenteHombreNumero: number;
  @IsNumber()
  @IsOptional()
  permanenteHombreSalario: number;
  @IsNumber()
  @IsOptional()
  permanenteMujerNumero: number;
  @IsNumber()
  @IsOptional()
  permanenteMujerSalario: number;
  @IsNumber()
  @IsOptional()
  ocasionalHombreNumero: number;
  @IsBoolean()
  @IsOptional()
  isHombrePagoEfectivo: boolean;
  @IsNumber()
  @IsOptional()
  ocacionalHombreSalario: number;
  @IsNumber()
  @IsOptional()
  ocasionalMujerNumero: number;
  @IsBoolean()
  @IsOptional()
  isMujerPagoEfectivo: boolean;
  @IsNumber()
  @IsOptional()
  ocacionalMujerSalario: number;
  @IsArray()
  @IsOptional()
  miembroHogar: Array<MiembroHogarDto>;
  @IsBoolean()
  @IsOptional()
  isInformanteProductor: boolean;
  @ValidateNested()
  @Type(() => PersonaNaturalDto)
  @IsOptional()
  personaInformante: PersonaNaturalDto;
  @IsString()
  @IsOptional()
  informanteTelefono: string;
  @IsString()
  @IsOptional()
  informanteRelacion: string;
  @IsNumber()
  @IsOptional()
  longitud: number;
  @IsNumber()
  @IsOptional()
  latitud: number;
  @IsNumber()
  @IsOptional()
  altitud: number;

  //campos adicionales
  @IsNumber()
  @IsOptional()
  regUsuario: number;
  @IsString()
  @IsOptional()
  foto: string;
  @IsString()
  @IsOptional()
  notasboleta: string;
  @IsString()
  @IsOptional()
  boletaIdLevanta: string;
  @IsString()
  @IsOptional()
  notaobservaciones: string;
  @IsBoolean()
  @IsOptional()
  enCampo: Boolean;

  @IsString()
  @IsOptional()
  usuarioCod: string;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;

  @IsDate()
  @Type(() => Date)
  @IsOptional()
  fechaInicio: Date;

  @IsDate()
  @Type(() => Date)
  @IsOptional()
  fechaFin?: Date;

  constructor(partial: Partial<BoletaDto>) {
    Object.assign(this, partial);
  }
}
