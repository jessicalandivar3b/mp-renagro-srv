export class AuditoriaClass {
  id: number;
  regUsuario: number;
  operacion: string;
  servicio: string;
  regFecha: Date = new Date();
  detalleReq: Record<string, any>;
  statusCode: string;
  detalleResp: Record<string, any>;
}

export class BoletaClass {
  id: number;
  arado: string;
  autoconsumoAgricola: string;
  autoconsumoApicola: string;
  autoconsumoAvicola: string;
  autoconsumoBovina: string;
  autoconsumoCuyesConejo: string;
  autoconsumoForestal: string;
  autoconsumoOtrasAve: string;
  autoconsumoOvinoCaprino: string;
  autoconsumoPorcicola: string;
  bombaAgua: string;
  bombaEstacionariaFumiga: string;
  bombaMochilaMotor: string;
  canton: string;
  cantonVive: string;
  carreton: string;
  codigoEncuestador: number;
  codigoUPA: string;
  numeroUPA: number;
  compradorAgricola: string;
  compradorApicola: string;
  compradorAvicola: string;
  compradorBovina: string;
  compradorCuyesConejo: string;
  compradorForestal: string;
  compradorOtrasAve: string;
  compradorOvinoCaprino: string;
  compradorPorcicola: string;
  cosechadora: string;
  desgranadora: string;
  direccionEmail: string;
  distanciaAlDomicilio: number;
  empacadora: string;
  empacadoraForestal: string;
  enfardadora: string;
  ensiladora: string;
  estadoBoleta: string;
  extenAgricolaInstitu: string;
  extenAgricolaRecibida: string;
  fangueadora: string;
  fertilizadora: string;
  fuenteAguaRiego: string;
  fumigadora: string;
  idLevanta: string;
  informanteRelacion: string;
  informanteTelefono: string;
  infraestructuraOtra: string;
  isAccRiego: boolean;
  isAgriFamiliarCamp: boolean;
  isAguaOtroMedio: boolean;
  isAguaPorTuberia: boolean;
  isAsesoramientoTecnico: boolean;
  isAsistenciaTecnica: boolean;
  isBodega: boolean;
  isComputadora: boolean;
  isConstruccionSecado: boolean;
  isCredito: boolean;
  isCuartoMaquinariaRiego: boolean;
  isEmpacador: boolean;
  isEnergiaElectrica: boolean;
  isEspacioComercio: boolean;
  isGestionFinanciamiento: boolean;
  isInfraestructura: boolean;
  isInfraestructuraNinguno: boolean;
  isInternet: boolean;
  isInvernadero: boolean;
  isKitAgricola: boolean;
  isLegalizacionTierra: boolean;
  isMaquinaria: boolean;
  isNinguno: boolean;
  isPertAsociacionCoop: boolean;
  isReservorio: boolean;
  isServicioHigienico: boolean;
  isSilo: boolean;
  isTerrenoAccedeRiego: boolean;
  isTratamientosDeAgua: boolean;
  isVacunaAgrocalidad: boolean;
  latitud: number;
  longitud: number;
  manejoResiduoAgricola: string;
  manejoResiduoAnimal: string;
  motocultor: string;
  motoguadania: string;
  motosierra: string;
  necesidadConocimiento: string;
  nombreAsociacionCoop: string;
  numeroBoleta: number;
  ocasionalHombreNumero: number;
  ocasionalHombreSalario: number;
  ocasionalMujerNumero: number;
  ocasionalMujerSalario: number;
  otroBeneficioEstado: string;
  otroMaquinariaEquipo: string;
  otroMaquinariaEquipoAcc: string;
  parroquia: string;
  parroquiaVive: string;
  permanenteHombreNumero: number;
  permanenteHombreSalario: number;
  permanenteMujerNumero: number;
  permanenteMujerSalario: number;
  personaInfoId: number;
  plantaElectricaTermica: string;
  poligono: number;
  prestamoDestino: string;
  prestamoFuente: string;
  prestamoNegacion: string;
  prestamoPersona: string;
  prestamoRazonNoGestiono: string;
  prinManejoEnvase: string;
  provincia: string;
  provinciaVive: string;
  rastra: string;
  respuestaNegativaMiembro: string;
  romplow: string;
  rotocultor: string;
  secadora: string;
  sectorMuestreo: string;
  segadora: string;
  sembradora: string;
  sistemaAguaRiego: string;
  sitioAgricola: string;
  sitioApicola: string;
  sitioAvicola: string;
  sitioBovina: string;
  sitioCuyesConejo: string;
  sitioForestal: string;
  sitioOtrasAve: string;
  sitioOvinoCaprino: string;
  sitioPorcicola: string;
  subsoladora: string;
  surcadora: string;
  telefonoCelular: string;
  telefonoConvencional: string;
  tipoDeMiembro: string;
  tractorForestal: string;
  tractorJardin: string;
  tractorOruga: string;
  tractorRueda: string;
  trilladora: string;
  bombaMochila: string;

  isIncorporaAbono: boolean;
  isEvitaErosion: boolean;
  isRotaCultivo: boolean;
  isPastoreoRotativo: boolean;
  isNoRealizaMejora: boolean;
  isOtraPracticaMejora: boolean;
  otraPracticaMejora: string;

  otroManejoResiduoAnimal: string;
  otroManejoResiduoAgricola: string;
  manejoEnvaseOtro: string;

  otraExtencionAgricolaInstitucion: string;
  otraNecesidadConocimientos: string;
  otroPrestamoFuente: string;
  otroPrestamoDestino: string;
  otroPrestamoNegacion: string;

  altitud: number;
  otraRazonNoGestionoPrestamo: string;

  //Relaciones a
  bovId: number;
  peotId: number;
  polId: number;
  porId: number;
  perId: number;
  //Auditoria
  regUsuario: number;
  actfecha: Date;
  actUsuario: number;
  regFecha: Date = new Date();
  estado: number;
  eliminado: boolean;
}

export class BovinoClass {
  id: number;
  capacidadTotalExplo: number;
  doblePropAjeno: number;
  doblePropPropio: number;
  galponesNumero: number;
  isNingunaVacuna: boolean;
  isNoSabeVacuna: boolean;
  ordeniadora: string;
  tanqueEnfriamiento: string;
  isVacaOrdeniadaAyer: boolean;
  isVacunaBrucelosi: boolean;
  isVacunaCarbunco: boolean;
  isVacunaFiebreAftosa: boolean;
  isVacunaIbr: boolean;
  isVacunaPapilomatosis: boolean;
  litrosLecheObtenido: number;
  noSabeProp: number;
  otraVacuna: string;
  prinFormaReproduccion: string;
  prinProduGanado: string;
  propParaCarneAjeno: number;
  propParaCarnePropio: number;
  propParaLecheAjeno: number;
  propParaLechePropio: number;
  subtotalPropio: number;
  subtotalAjeno: number;
  subtotalHembra: number;
  subtotalMacho: number;
  ternera: number;
  ternero: number;
  torete: number;
  toro: number;
  totalGanado: number;
  totalGanadoProp: number;
  vacasEnProdu: number;
  vacasSeca: number;
  vacona: number;
  //Auditoria
  regUsuario: number;
  actfecha: Date;
  actUsuario: number;
  regFecha: Date = new Date();
  estado: number;
  eliminado: boolean;
}

export class CultivoClass {
  id: number;
  formaCultivar: string;
  cultivoAsociado: string;
  isCertificacionOrganica: boolean;
  isControlPlagasOrganico: boolean;
  isControlPlagasQuimico: boolean;
  isLlevaRegistroProd: boolean;
  isSeguroAgricola: boolean;
  isUsoFertOrganico: boolean;
  isUsoFertQuimico: boolean;
  isUsoMaterialVegetativo: boolean;
  isUsoSemillaNativaCamp: boolean;
  metodoDeRiego: string;
  nombreCultivo: string;
  otroNombreCultivo: string;
  sacosDeUreaUsado: number;
  superficiePlantada: number;
  superficiePlantadaUnidad: string;
  superficieRiego: number;
  superficieRiegoUnidad: string;
  //Relaciones a
  terId: number;
  //Auditoria
  regUsuario: number;
  actfecha: Date;
  actUsuario: number;
  regFecha: Date = new Date();
  estado: number;
  eliminado: boolean;
}

export class ForestalClass {
  id: number;
  edadEspecie: number;
  nombreEspecie: string;
  otroNombreEspecieForestal: string;
  principalDestinoUso: string;
  superficiePlantada: number;
  superficiePlantadaUnidad: string;
  //Relaciones a
  terId: number;
  //Auditoria
  regUsuario: number;
  actfecha: Date;
  actUsuario: number;
  regFecha: Date = new Date();
  estado: number;
  eliminado: boolean;
}

export class MiembroHogarClass {
  id: number;
  anioMasAltoAprobado: number;
  autoidentificacion: string;
  tipoIdentificacion: string;
  identificacion: string;
  edad: number;
  genero: string;
  hogarNumero: number;
  horasOtrasResp: number;
  isFueRemunerado: boolean;
  manejoTerrenos: string;
  nivelInstruccion: string;
  numeroHorasSemanales: number;
  primerApellido: string;
  primerNombre: string;
  relacionPersonaProd: string;
  //Relaciones a
  bolId: number;
  //Auditoria
  regUsuario: number;
  actfecha: Date;
  actUsuario: number;
  regFecha: Date = new Date();
  estado: number;
  eliminado: boolean;
}

export class PecuarioOtroClass {
  id: number;
  alpaca: number;
  avestruce: number;
  codornice: number;
  colmenaAbejaMelifera: number;
  colmenaAbejaMelipona: number;
  conejo: number;
  cuy: number;
  ganadoAsno: number;
  ganadoCaballar: number;
  ganadoCaprino: number;
  ganadoMular: number;
  ganadoOvino: number;
  llama: number;
  otraEspecie: number;
  otraEspecieNombre: string;
  pato: number;
  pavo: number;
  //Auditoria
  regUsuario: number;
  actfecha: Date;
  actUsuario: number;
  regFecha: Date = new Date();
  estado: number;
  eliminado: boolean;
}

export class PersonaClass {
  id: number;
  identificacion: string;
  personaNatural: boolean;
  primerApellido: string;
  primerNombre: string;
  razonSocial: string;
  segundoApellido: string;
  segundoNombre: string;
  tipoIdentificacion: string;
  //Auditoria
  regUsuario: number;
  actfecha: Date;
  actUsuario: number;
  regFecha: Date = new Date();
  estado: number;
  eliminado: boolean;
}

export class PolloClass {
  id: number;
  explotacionPollo: number;
  galponesPollo: number;
  isBronquitisEnfer: boolean;
  isGumboroEnfer: boolean;
  isLlaringotraqueitisEnf: boolean;
  isMycoplasmaEnfer: boolean;
  isNewcastleEnfer: boolean;
  isNingunaEnfer: boolean;
  otraEnfer: string;
  isSalmonellaEnfer: boolean;
  isTrtEnfer: boolean;
  numAvesTraspatio: number;
  numBroiler: number;
  numCiclosBroiler: number;
  numCiclosPonedora: number;
  numCiclosReproLiviano: number;
  numCiclosReproPesado: number;
  numPonedora: number;
  numReproLiviano: number;
  numReproPesado: number;
  otraRazonNoRegistro: string;
  isPolloCorresponde: boolean;
  razonNoRegistro: string;
  //Auditoria
  regUsuario: number;
  actfecha: Date;
  actUsuario: number;
  regFecha: Date = new Date();
  estado: number;
  eliminado: boolean;
}

export class PorcinoClass {
  id: number;
  capaciExplotCerdo: number;
  fuenteReprodruccionPor: string;
  galponExistentePor: number;
  isColibacilosisDiarrea: boolean;
  isFiebreAftosa: boolean;
  isNeumoniaPorEnzootica: boolean;
  isNinguna: boolean;
  isNoSabeNoResponde: boolean;
  isOtra: boolean;
  isParvovirusMoquera: boolean;
  isPasteurellaNeumonia: boolean;
  isPestePorClasica: boolean;
  masDosMesHembraPor: number;
  masDosMesMachoPor: number;
  menosDosMesHembraPor: number;
  menosDosMesMachoPor: number;
  propioHembraPor: number;
  propioMachoPor: number;
  reproductorHembraPor: number;
  reproductorMachoPor: number;
  totalHembraPor: number;
  totalMachoPor: number;
  //Auditoria
  regUsuario: number;
  actfecha: Date;
  actUsuario: number;
  regFecha: Date = new Date();
  estado: number;
  eliminado: boolean;
}

export class TerrenoClass {
  id: number;
  accesoTierra: string;
  coberturaTierra: string;
  isCultivoEnTerreno: boolean;
  isInfraestructura: boolean;
  isManoDeObra: boolean;
  isMaquinariaImplemento: boolean;
  isTerrenoPrincipal: boolean;
  superficie: number;
  superficieUnidad: string;
  tenencia: string;
  terrenoNumero: number;
  //ManyToOne -> Una Boleta tiene muchos terrenos
  bolId: number;
  //Auditoria
  regUsuario: number;
  actfecha: Date;
  actUsuario: number;
  regFecha: Date = new Date();
  estado: number;
  eliminado: boolean;
}
