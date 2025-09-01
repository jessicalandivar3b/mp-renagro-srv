import { HttpException, HttpStatus } from '@nestjs/common';
import { BoletaDto } from '../dto/boleta.dto';
import { CultivoDto } from '../dto/cultivo.dto';
import { CultivoForestalDto } from '../dto/cultivo.forestal.dto';
import { MiembroHogarDto } from '../dto/miembro.hogar.dto';
import { PecuarioBovinoDto } from '../dto/pecuarioBovino.dto';
import { PecuarioOtroDto } from '../dto/pecuarioOtro.dto';
import { PecuarioPolloDto } from '../dto/pecuarioPollo.dto';
import { PecuarioPorcinoDto } from '../dto/pecuarioPorcino.dto';
import { PersonaDto } from '../dto/persona.dto';
import { PersonaNaturalDto } from '../dto/persona.natural.dto';
import { TerrenoDto } from '../dto/terreno.dto';
import {
  BoletaClass,
  BovinoClass,
  CultivoClass,
  ForestalClass,
  MiembroHogarClass,
  PecuarioOtroClass,
  PersonaClass,
  PolloClass,
  PorcinoClass,
  TerrenoClass,
} from './micro.entities.utils';

/**
 * Genera las entidades a enviar
 */
export class BoletaEntityUtils {
  static boletaEntity(
    body: BoletaDto,
    bovId: number,
    peotId: number,
    polId: number,
    porId: number,
    perProdId: number,
    perInfId: number,
    userId: number,
  ): BoletaClass {
    const entidad = new BoletaClass();
    try {
      entidad.regUsuario = userId;
      entidad.provinciaVive = body.provinciaVive;
      entidad.cantonVive = body.cantonVive;
      entidad.parroquiaVive = body.parroquiaVive;
      entidad.telefonoConvencional = body.telefonoConvencional;
      entidad.telefonoCelular = body.telefonoCelular;
      entidad.direccionEmail = body.direccionEmail;
      entidad.tipoDeMiembro = body.tipoDeMiembro;
      entidad.nombreAsociacionCoop = body.nombreAsociacionCoop;
      entidad.respuestaNegativaMiembro = body.respuestaNegativaMiembro;
      entidad.otroMaquinariaEquipoAcc = body.otroMaquinariaEquipoAcceso;
      entidad.otroMaquinariaEquipo = body.otroMaquinariaEquipo;
      entidad.infraestructuraOtra = body.infraestructuraOtra;
      entidad.extenAgricolaInstitu = body.extencionAgricolaInstitucion;
      entidad.extenAgricolaRecibida = body.extencionAgricolaRecibida;
      entidad.prestamoPersona = body.prestamoPersona;
      entidad.prestamoFuente = body.prestamoFuente;
      entidad.prestamoDestino = body.prestamoDestino;
      entidad.prestamoNegacion = body.prestamoNegacion;
      entidad.isGestionFinanciamiento = body.isGestionFinanciamiento;
      entidad.prestamoRazonNoGestiono = body.prestamoRazonNoGestiono;
      entidad.permanenteHombreSalario = body.permanenteHombreSalario;
      entidad.permanenteHombreNumero = body.permanenteHombreNumero;
      entidad.permanenteMujerNumero = body.permanenteMujerNumero;
      entidad.permanenteMujerSalario = body.permanenteMujerSalario;
      entidad.ocasionalHombreSalario = body.ocacionalHombreSalario;
      entidad.ocasionalMujerSalario = body.ocacionalMujerSalario;
      entidad.personaInfoId = perInfId;
      entidad.informanteTelefono = body.informanteTelefono;
      entidad.informanteRelacion = body.informanteRelacion;
      entidad.isNinguno = body.isNinguno;
      entidad.isCredito = body.isCredito;
      entidad.isEspacioComercio = body.isEspacioComercio;
      entidad.isInfraestructura = body.isInfraestructura;
      entidad.isMaquinaria = body.isMaquinaria;
      entidad.isAgriFamiliarCamp = body.isAgriculturaFamiliarCamp;
      entidad.isAccRiego = body.isAccesoRiego;
      entidad.isVacunaAgrocalidad = body.isVacunaAgrocalidad;
      entidad.isKitAgricola = body.isKitAgricola;
      entidad.isAsesoramientoTecnico = body.isAsesoramientoTecnico;
      entidad.isLegalizacionTierra = body.isLegalizacionTierra;
      entidad.isAsistenciaTecnica = body.isAsistenciaTecnica;
      entidad.otroBeneficioEstado = body.otroBeneficioEstado;
      entidad.isNoRealizaMejora = body.isNoRealizaMejora;
      entidad.isOtraPracticaMejora = body.isOtraPracticaMejora;
      entidad.otraPracticaMejora = body.otraPracticaMejora;
      entidad.isIncorporaAbono = body.isIncorporaAbono;
      entidad.isEvitaErosion = body.isEvitaErosion;
      entidad.isRotaCultivo = body.isRotaCultivo;
      entidad.isPastoreoRotativo = body.isPastoreoRotativo;
      entidad.otroManejoResiduoAgricola = body.otroManejoResiduoAgricola;
      entidad.otroManejoResiduoAnimal = body.otroManejoResiduoAnimal;
      entidad.manejoEnvaseOtro = body.manejoEnvaseOtro;
      entidad.arado = body.arado;
      entidad.autoconsumoAgricola = body.autoconsumoAgricola;
      entidad.autoconsumoApicola = body.autoconsumoApicola;
      entidad.autoconsumoAvicola = body.autoconsumoAvicola;
      entidad.autoconsumoBovina = body.autoconsumoBovina;
      entidad.autoconsumoCuyesConejo = body.autoconsumoCuyesConejos;
      entidad.autoconsumoForestal = body.autoconsumoForestal;
      entidad.autoconsumoOtrasAve = body.autoconsumoOtrasAves;
      entidad.autoconsumoOvinoCaprino = body.autoconsumoOvinoCaprino;
      entidad.autoconsumoPorcicola = body.autoconsumoPorcicola;
      entidad.bombaAgua = body.bombaAgua;
      entidad.bombaEstacionariaFumiga = body.bombaEstacionariaFumiga;
      entidad.bombaMochilaMotor = body.bombaMochilaMotor;
      entidad.canton = body.canton;
      entidad.carreton = body.carreton;
      entidad.codigoEncuestador = body.codigoEncuestador;
      entidad.codigoUPA = body.codigoUPA;
      entidad.numeroUPA = body.numeroUPA;
      entidad.compradorAgricola = body.compradorAgricola;
      entidad.compradorApicola = body.compradorApicola;
      entidad.compradorAvicola = body.compradorAvicola;
      entidad.compradorBovina = body.compradorBovina;
      entidad.compradorCuyesConejo = body.compradorCuyesConejos;
      entidad.compradorForestal = body.compradorForestal;
      entidad.compradorOtrasAve = body.compradorOtrasAves;
      entidad.compradorOvinoCaprino = body.compradorOvinoCaprino;
      entidad.compradorPorcicola = body.compradorPorcicola;
      entidad.cosechadora = body.cosechadora;
      entidad.desgranadora = body.desgranadora;
      entidad.distanciaAlDomicilio = body.distanciaAlDomicilio;
      entidad.empacadora = body.empacadora;
      entidad.empacadoraForestal = body.empacadoraForestal;
      entidad.enfardadora = body.enfardadora;
      entidad.ensiladora = body.ensiladora;
      entidad.estadoBoleta = body.estadoBoleta;
      entidad.fangueadora = body.fangueadora;
      entidad.fertilizadora = body.fertilizadora;
      entidad.fuenteAguaRiego = body.fuenteAguaRiego;
      entidad.fumigadora = body.fumigadora;
      entidad.idLevanta = body.idLevanta;
      entidad.isAguaOtroMedio = body.isAguaOtroMedio;
      entidad.isAguaPorTuberia = body.isAguaPorTuberia;
      entidad.isBodega = body.isBodega;
      entidad.isComputadora = body.isComputadora;
      entidad.isConstruccionSecado = body.isConstruccionSecado;
      entidad.isCuartoMaquinariaRiego = body.isCuartoMaquinariaRiego;
      entidad.isEmpacador = body.isEmpacador;
      entidad.isEnergiaElectrica = body.isEnergiaElectrica;
      entidad.isInfraestructuraNinguno = body.isInfraestructuraNinguno;
      entidad.isInternet = body.isInternet;
      entidad.isInvernadero = body.isInvernadero;
      entidad.isPertAsociacionCoop = body.isPerteneceAsociacionCoop;
      entidad.isReservorio = body.isReservorio;
      entidad.isServicioHigienico = body.isServicioHigienico;
      entidad.isSilo = body.isSilo;
      entidad.isTerrenoAccedeRiego = body.isTerrenoAccedeRiego;
      entidad.isTratamientosDeAgua = body.isTratamientoAgua;
      entidad.latitud = body.latitud;
      entidad.longitud = body.longitud;
      entidad.manejoResiduoAgricola = body.manejoResiduoAgricola;
      entidad.manejoResiduoAnimal = body.manejoResiduoAnimal;
      entidad.motocultor = body.motocultor;
      entidad.motoguadania = body.motoguadania;
      entidad.motosierra = body.motosierra;
      entidad.necesidadConocimiento = body.necesidadConocimientos;
      entidad.numeroBoleta = body.numeroBoleta;
      entidad.ocasionalHombreNumero = body.ocasionalHombreNumero;
      entidad.ocasionalMujerNumero = body.ocasionalMujerNumero;
      entidad.parroquia = body.parroquia;
      entidad.plantaElectricaTermica = body.plantaElectricaTermica;
      entidad.poligono = body.poligono;
      entidad.prinManejoEnvase = body.manejoEnvase;
      entidad.provincia = body.provincia;
      entidad.rastra = body.rastra;
      entidad.romplow = body.romplow;
      entidad.rotocultor = body.rotocultor;
      entidad.secadora = body.secadora;
      entidad.sectorMuestreo = body.sectorMuestreo;
      entidad.segadora = body.segadora;
      entidad.sembradora = body.sembradora;
      entidad.sistemaAguaRiego = body.sistemaAguaRiego;
      entidad.sitioAgricola = body.sitioAgricola;
      entidad.sitioApicola = body.sitioApicola;
      entidad.sitioAvicola = body.sitioAvicola;
      entidad.sitioBovina = body.sitioBovina;
      entidad.sitioCuyesConejo = body.sitioCuyesConejos;
      entidad.sitioForestal = body.sitioForestal;
      entidad.sitioOtrasAve = body.sitioOtrasAves;
      entidad.sitioOvinoCaprino = body.sitioOvinoCaprino;
      entidad.sitioPorcicola = body.sitioPorcicola;
      entidad.subsoladora = body.subsoladora;
      entidad.surcadora = body.surcadora;
      entidad.tractorForestal = body.tractorForestal;
      entidad.tractorJardin = body.tractorJardin;
      entidad.tractorOruga = body.tractorOruga;
      entidad.tractorRueda = body.tractorRueda;
      entidad.trilladora = body.trilladora;
      entidad.bombaMochila = body.bombaMochila;
      entidad.otraExtencionAgricolaInstitucion =
        body.otraExtencionAgricolaInstitucion;
      entidad.otraNecesidadConocimientos = body.otraNecesidadConocimientos;
      entidad.otroPrestamoFuente = body.otroPrestamoFuente;
      entidad.otroPrestamoDestino = body.otroPrestamoDestino;
      entidad.otroPrestamoNegacion = body.otroPrestamoNegacion;
      entidad.otraRazonNoGestionoPrestamo = body.otraRazonNoGestionoPrestamo;
      entidad.altitud = body.altitud;
      // FK
      entidad.bovId = bovId;
      entidad.peotId = peotId;
      entidad.polId = polId;
      entidad.porId = porId;
      entidad.perId = perProdId;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return entidad;
  }

  static bovinoEntity(body: PecuarioBovinoDto, userId: number): BovinoClass {
    const bovino = new BovinoClass();
    try {
      //Auditoria
      bovino.regUsuario = userId;
      bovino.ternero = body.terneros;
      bovino.torete = body.toretes;
      bovino.toro = body.toros;
      bovino.subtotalMacho = body.subtotalMachos;
      bovino.ternera = body.terneras;
      bovino.vacona = body.vaconas;
      bovino.vacasEnProdu = body.vacasEnProduccion;
      bovino.vacasSeca = body.vacasSecas;
      bovino.subtotalHembra = body.subtotalHembras;
      bovino.totalGanado = body.totalGanado;
      bovino.propParaLechePropio = body.propositoParaLechePropio;
      bovino.propParaCarnePropio = body.propositoParaCarnePropio;
      bovino.doblePropPropio = body.doblePropositoPropio;
      bovino.subtotalPropio = body.subtotalPropio;
      bovino.propParaLecheAjeno = body.propositoParaLecheAjeno;
      bovino.propParaCarneAjeno = body.propositoParaCarneAjeno;
      bovino.doblePropAjeno = body.doblePropositoAjeno;
      bovino.subtotalAjeno = body.subtotalAjenos;
      bovino.noSabeProp = body.noSabeProposito;
      bovino.totalGanadoProp = body.totalGanadoProposito;
      bovino.galponesNumero = body.numeroGalpones;
      bovino.capacidadTotalExplo = body.capacidadTotalExplotacion;
      bovino.isVacaOrdeniadaAyer = body.isVacaOrdeniadaAyer;
      bovino.litrosLecheObtenido = body.litrosLecheObtenido;
      bovino.isNingunaVacuna = body.isNingunaVacuna;
      bovino.isNoSabeVacuna = body.isNoSabeVacuna;
      bovino.isVacunaBrucelosi = body.isVacunaBrucelosis;
      bovino.isVacunaCarbunco = body.isVacunaCarbunco;
      bovino.isVacunaFiebreAftosa = body.isVacunaFiebreAftosa;
      bovino.isVacunaIbr = body.isVacunaIBR;
      bovino.isVacunaPapilomatosis = body.isVacunaPapilomatosisBovina;
      bovino.otraVacuna = body.otraVacuna;
      bovino.ordeniadora = body.ordeniadora;
      bovino.tanqueEnfriamiento = body.tanqueEnfriamiento;
      bovino.prinFormaReproduccion = body.principalFormaReproduccion;
      bovino.prinProduGanado = body.principalProduccionGanado;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return bovino;
  }

  static cultivoEntity(
    body: CultivoDto,
    userId: number,
    terId: number,
  ): CultivoClass {
    const cultivo = new CultivoClass();
    try {
      cultivo.regUsuario = userId;
      cultivo.formaCultivar = body.formaCultivar;
      cultivo.cultivoAsociado = body.cultivoAsociado;
      cultivo.isCertificacionOrganica = body.isCertificacionOrganica;
      cultivo.isControlPlagasOrganico = body.isControlPlagasOrganico;
      cultivo.isControlPlagasQuimico = body.isControlPlagasQuimico;
      cultivo.isLlevaRegistroProd = body.isLlevaRegistroProduccion;
      cultivo.isSeguroAgricola = body.isSeguroAgricola;
      cultivo.isUsoFertOrganico = body.isUsoFertilizanteOrganico;
      cultivo.isUsoFertQuimico = body.isUsoFertilizanteQuimico;
      cultivo.isUsoMaterialVegetativo = body.isUsoMaterialVegetativo;
      cultivo.isUsoSemillaNativaCamp = body.isUsoSemillaNativaCampesina;
      cultivo.metodoDeRiego = body.metodoDeRiego;
      cultivo.nombreCultivo = body.nombreCultivo;
      cultivo.otroNombreCultivo = body.otroNombreCultivo;
      cultivo.sacosDeUreaUsado = body.sacosDeUreaUsado;
      cultivo.superficiePlantada = body.superficiePlantada;
      cultivo.superficiePlantadaUnidad = body.superficiePlantadaUnidad;
      cultivo.superficieRiego = body.superficieRiego;
      cultivo.superficieRiegoUnidad = body.superficieRiegoUnidad;
      cultivo.terId = terId;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return cultivo;
  }

  static forestalEntity(
    body: CultivoForestalDto,
    userId: number,
    terId: number,
  ): ForestalClass {
    const forestal = new ForestalClass();
    try {
      forestal.regUsuario = userId;
      forestal.edadEspecie = body.edadEspecieForestal;
      forestal.nombreEspecie = body.nombreEspecieForestal;
      forestal.otroNombreEspecieForestal = body.otroNombreEspecieForestal;
      forestal.principalDestinoUso = body.principalDestinoDeUso;
      forestal.superficiePlantada = body.superficiePlantada;
      forestal.superficiePlantadaUnidad = body.superficiePlantadaUnidad;
      forestal.terId = terId;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return forestal;
  }

  static miembroHogarEntity(
    body: MiembroHogarDto,
    userId: number,
    bolId: number,
  ): MiembroHogarClass {
    const miembro = new MiembroHogarClass();
    try {
      miembro.regUsuario = userId;
      miembro.anioMasAltoAprobado = body.anioMasAltoAprobado;
      miembro.autoidentificacion = body.autoidentificacion;
      miembro.tipoIdentificacion = body.tipoIdentificacion;
      miembro.identificacion = body.identificacion;
      miembro.edad = body.edad;
      miembro.genero = body.genero;
      miembro.hogarNumero = body.noHogar;
      miembro.horasOtrasResp = body.horasOtrasResponsabilidades;
      miembro.isFueRemunerado = body.isFueRemunerado;
      miembro.manejoTerrenos = body.manejoTerrenos;
      miembro.nivelInstruccion = body.nivelInstruccion;
      miembro.numeroHorasSemanales = body.numeroHorasSemanales;
      miembro.primerApellido = body.primerApellido;
      miembro.primerNombre = body.primerNombre;
      miembro.relacionPersonaProd = body.relacionPersonaProd;
      miembro.bolId = bolId;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return miembro;
  }

  static pecuarioOtroEntity(
    body: PecuarioOtroDto,
    userId: number,
  ): PecuarioOtroClass {
    const pecuarioOtro = new PecuarioOtroClass();
    try {
      pecuarioOtro.regUsuario = userId;
      pecuarioOtro.ganadoOvino = body.ganadoOvino;
      pecuarioOtro.ganadoCaprino = body.ganadoCaprino;
      pecuarioOtro.ganadoCaballar = body.ganadoCaballar;
      pecuarioOtro.ganadoMular = body.ganadoMular;
      pecuarioOtro.ganadoAsno = body.ganadoAsnos;
      pecuarioOtro.colmenaAbejaMelifera = body.colmenasAbejasMeliferas;
      pecuarioOtro.colmenaAbejaMelipona = body.colmenasAbejasMeliponas;
      pecuarioOtro.alpaca = body.alpacas;
      pecuarioOtro.llama = body.llamas;
      pecuarioOtro.cuy = body.cuyes;
      pecuarioOtro.conejo = body.conejos;
      pecuarioOtro.pavo = body.pavos;
      pecuarioOtro.avestruce = body.avestruces;
      pecuarioOtro.codornice = body.codornices;
      pecuarioOtro.pato = body.patos;
      pecuarioOtro.otraEspecie = body.otrasEspecies;
      pecuarioOtro.otraEspecieNombre = body.otraEspecieNombre;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return pecuarioOtro;
  }

  static personaEntityInformante(
    body: PersonaNaturalDto,
    userId: number,
  ): PersonaClass {
    const persona = new PersonaClass();
    try {
      persona.regUsuario = userId;
      persona.primerNombre = body.primerNombre;
      persona.segundoNombre = body.segundoNombre;
      persona.primerApellido = body.primerApellido;
      persona.segundoApellido = body.segundoApellido;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return persona;
  }

  static personaEntityProductora(
    body: PersonaDto,
    userId: number,
  ): PersonaClass {
    const persona = new PersonaClass();
    try {
      persona.regUsuario = userId;
      persona.personaNatural = body.isPersonaNatural;
      persona.primerNombre = body.primerNombre;
      persona.segundoNombre = body.segundoNombre;
      persona.primerApellido = body.primerApellido;
      persona.segundoApellido = body.segundoApellido;
      persona.razonSocial = body.razonSocial;
      persona.tipoIdentificacion = body.tipoIdentificacion;
      persona.identificacion = body.identificacion;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return persona;
  }

  static polloEntity(body: PecuarioPolloDto, userId: number): PolloClass {
    const pollo = new PolloClass();
    try {
      pollo.regUsuario = userId;
      pollo.isNingunaEnfer = body.isNingunaEnfermedad;
      pollo.isNewcastleEnfer = body.isNewcastleEnfermedad;
      pollo.isSalmonellaEnfer = body.isSalmonellaEnfermedad;
      pollo.isGumboroEnfer = body.isGumboroEnfermedad;
      pollo.isTrtEnfer = body.isTRTEnfermedad;
      pollo.isBronquitisEnfer = body.isBronquitisEnfermedad;
      pollo.isMycoplasmaEnfer = body.isMycoplasmaEnfermedad;
      pollo.isLlaringotraqueitisEnf = body.isLlaringotraqueitisEnfermedad;
      pollo.otraEnfer = body.otraEnfermedad;
      pollo.isPolloCorresponde = body.isPollosCorresponde;
      pollo.numBroiler = body.numBroilers;
      pollo.numReproLiviano = body.numReproLivianos;
      pollo.numReproPesado = body.numReproPesados;
      pollo.numPonedora = body.numPonedoras;
      pollo.numCiclosBroiler = body.numCiclosBroilers;
      pollo.numCiclosPonedora = body.numCiclosPonedoras;
      pollo.numCiclosReproLiviano = body.numReproLivianos;
      pollo.numCiclosReproPesado = body.numReproPesados;
      pollo.numAvesTraspatio = body.numAvesTraspatio;
      pollo.razonNoRegistro = body.razonNoRegistro;
      pollo.otraRazonNoRegistro = body.otraRazonNoRegistro;
      pollo.galponesPollo = body.galponesPollos;
      pollo.explotacionPollo = body.explotacionPollos;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return pollo;
  }

  static porcinoEntity(body: PecuarioPorcinoDto, userId: number): PorcinoClass {
    const porcino = new PorcinoClass();
    try {
      porcino.regUsuario = userId;
      porcino.menosDosMesMachoPor = body.menos2MesMachoPorcino;
      porcino.menosDosMesHembraPor = body.menos2MesesHembrasPorcino;
      porcino.masDosMesMachoPor = body.mas2MesMachoPorcino;
      porcino.masDosMesHembraPor = body.mas2MesHembraPorcino;
      porcino.totalMachoPor = body.totalMachoPorcino;
      porcino.totalHembraPor = body.totalHembraPorcino;
      porcino.reproductorMachoPor = body.reproductorMachoPorcino;
      porcino.reproductorHembraPor = body.reproductorHembraPorcino;
      porcino.propioMachoPor = body.propioMachoPorcino;
      porcino.propioHembraPor = body.propioHembraPorcino;
      porcino.fuenteReprodruccionPor = body.fuenteReprodruccionPorcina;
      porcino.isNinguna = body.isNinguna;
      porcino.isNoSabeNoResponde = body.isNoSabeNoResponde;
      porcino.isPestePorClasica = body.isPestePorcinaClasica;
      porcino.isNeumoniaPorEnzootica = body.isNeumoniaPorcinaEnzootica;
      porcino.isColibacilosisDiarrea = body.isColibacilosisDiarrea;
      porcino.isParvovirusMoquera = body.isParvovirusMoquera;
      porcino.isPasteurellaNeumonia = body.isPasteurellaNeumonia;
      porcino.isFiebreAftosa = body.isFiebreAftosa;
      porcino.isOtra = body.isOtra;
      porcino.galponExistentePor = body.galponExistentePorcino;
      porcino.capaciExplotCerdo = body.capacidadExplotacionCerdos;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return porcino;
  }

  static terrenoEntity(
    body: TerrenoDto,
    userId: number,
    bolId: number,
  ): TerrenoClass {
    const terreno = new TerrenoClass();
    try {
      terreno.regUsuario = userId;
      terreno.accesoTierra = body.accesoTierra;
      terreno.coberturaTierra = body.coberturaTierra;
      terreno.isCultivoEnTerreno = body.isCultivoEnTerrenos;
      terreno.isInfraestructura = body.isInfraestructura;
      terreno.isManoDeObra = body.isManoDeObra;
      terreno.isMaquinariaImplemento = body.isMaquinariaImplementos;
      terreno.isTerrenoPrincipal = body.isTerrenoPrincipal;
      terreno.superficie = body.superficie;
      terreno.superficieUnidad = body.superficieUnidad;
      terreno.tenencia = body.tenencia;
      terreno.terrenoNumero = body.terrenoNo;
      terreno.bolId = bolId;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return terreno;
  }
}
