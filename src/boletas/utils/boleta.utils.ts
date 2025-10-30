import { HttpException, HttpStatus } from '@nestjs/common';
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
import { BoletaEstado } from './boleta.interface.utils';
import { BoletaDto } from '../dto/boleta.dto';

/**
 * Funciones para boleta
 */
export class BoletaUtils {
  /**
   *  Genera el DTO de respuesta para busqueda de boleta
   * @param terrenoList
   * @param cultivoList
   * @param forestalList
   * @returns Lista DTO armado
   */
  static generaRespuestaTerrenoDto(
    terrenoList: TerrenoClass[],
    cultivoList: CultivoClass[],
    forestalList: ForestalClass[],
  ): TerrenoDto[] {
    const listDto: TerrenoDto[] = [];
    try {
      if (terrenoList !== null) {
        terrenoList.forEach((terreno) => {
          const terrenoDto = new TerrenoDto();
          //Inicio CAP01 Terrenos
          terrenoDto.terrenoNo = terreno.terrenoNumero;
          terrenoDto.tenencia = terreno.tenencia;
          terrenoDto.accesoTierra = terreno.accesoTierra;
          terrenoDto.coberturaTierra = terreno.coberturaTierra;
          terrenoDto.superficieUnidad = terreno.superficieUnidad;
          terrenoDto.superficie = terreno.superficie;
          terrenoDto.isInfraestructura = terreno.isInfraestructura;
          terrenoDto.isManoDeObra = terreno.isManoDeObra;
          terrenoDto.isMaquinariaImplementos = terreno.isMaquinariaImplemento;
          terrenoDto.isTerrenoPrincipal = terreno.isTerrenoPrincipal;
          //Fin CAP 01
          terrenoDto.isCultivoEnTerrenos =
            cultivoList.length > 0 ? true : false;
          terrenoDto.cultivos = cultivoList
            .filter((cultivo) => terreno.id === cultivo.terId)
            .map((cultivo) => {
              const cultivoDto = new CultivoDto();
              cultivoDto.nombreCultivo = cultivo.nombreCultivo;
              cultivoDto.otroNombreCultivo = cultivo.otroNombreCultivo;
              cultivoDto.superficiePlantada = cultivo.superficiePlantada;
              cultivoDto.superficiePlantadaUnidad =
                cultivo.superficiePlantadaUnidad;
              cultivoDto.superficieRiego = cultivo.superficieRiego;
              cultivoDto.superficieRiegoUnidad = cultivo.superficieRiegoUnidad;
              cultivoDto.metodoDeRiego = cultivo.metodoDeRiego;
              cultivoDto.cultivoAsociado = cultivo.cultivoAsociado;
              cultivoDto.formaCultivar = cultivo.formaCultivar;
              cultivoDto.isControlPlagasQuimico =
                cultivo.isControlPlagasQuimico;
              cultivoDto.isControlPlagasOrganico =
                cultivo.isControlPlagasOrganico;
              cultivoDto.sacosDeUreaUsado = cultivo.sacosDeUreaUsado;
              cultivoDto.isUsoFertilizanteQuimico = cultivo.isUsoFertQuimico;
              cultivoDto.isUsoFertilizanteOrganico = cultivo.isUsoFertOrganico;
              cultivoDto.isUsoSemillaNativaCampesina =
                cultivo.isUsoSemillaNativaCamp;
              cultivoDto.isUsoMaterialVegetativo =
                cultivo.isUsoMaterialVegetativo;
              cultivoDto.isCertificacionOrganica =
                cultivo.isCertificacionOrganica;
              cultivoDto.isSeguroAgricola = cultivo.isSeguroAgricola;
              cultivoDto.isLlevaRegistroProduccion =
                cultivo.isLlevaRegistroProd;
              return cultivoDto;
            });
          terrenoDto.isPoseeEspeciesForestales =
            forestalList.length > 0 ? true : false;
          terrenoDto.cultivosForestales = forestalList
            .filter((forestal) => terreno.id === forestal.terId)
            .map((forestal) => {
              const forestalDto = new CultivoForestalDto();
              forestalDto.nombreEspecieForestal = forestal.nombreEspecie;
              forestalDto.otroNombreEspecieForestal =
                forestal.otroNombreEspecieForestal;
              forestalDto.edadEspecieForestal = forestal.edadEspecie;
              forestalDto.superficiePlantada = forestal.superficiePlantada;
              forestalDto.superficiePlantadaUnidad =
                forestal.superficiePlantadaUnidad;
              forestalDto.principalDestinoDeUso = forestal.principalDestinoUso;
              return forestalDto;
            });
          listDto.push(terrenoDto);
        });
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return listDto;
  }

  /**
   * Genera el DTO de respuesta para busqueda de boleta
   * @param classList
   * @returns Lista DTO armado
   */
  static generaRespuestaMiembroHogarDto(
    miembroList: MiembroHogarClass[],
  ): MiembroHogarDto[] {
    const listDto: MiembroHogarDto[] = [];
    try {
      if (miembroList !== null) {
        miembroList.forEach((miembro: MiembroHogarClass) => {
          const miembroHogar = new MiembroHogarDto();
          miembroHogar.noHogar = miembro.hogarNumero;
          miembroHogar.primerNombre = miembro.primerNombre;
          miembroHogar.primerApellido = miembro.primerApellido;
          miembroHogar.tipoIdentificacion = miembro.tipoIdentificacion;
          miembroHogar.identificacion = miembro.identificacion;
          miembroHogar.relacionPersonaProd = miembro.relacionPersonaProd;
          miembroHogar.manejoTerrenos = miembro.manejoTerrenos;
          miembroHogar.edad = miembro.edad;
          miembroHogar.genero = miembro.genero;
          miembroHogar.autoidentificacion = miembro.autoidentificacion;
          miembroHogar.nivelInstruccion = miembro.nivelInstruccion;
          miembroHogar.anioMasAltoAprobado = miembro.anioMasAltoAprobado;
          miembroHogar.numeroHorasSemanales = miembro.numeroHorasSemanales;
          miembroHogar.isFueRemunerado = miembro.isFueRemunerado;
          miembroHogar.horasOtrasResponsabilidades = miembro.horasOtrasResp;
          listDto.push(miembroHogar);
        });
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return listDto;
  }

  /**
   * Genera DTO de persona productora
   * @param persona
   * @returns
   */
  static generaRespuestaPesonaDtoProductora(persona: PersonaClass): PersonaDto {
    const personaProDto = new PersonaDto({});
    try {
      if (persona !== null) {
        personaProDto.isPersonaNatural = persona.personaNatural;
        personaProDto.primerNombre = persona.primerNombre;
        personaProDto.segundoNombre = persona.segundoNombre;
        personaProDto.primerApellido = persona.primerApellido;
        personaProDto.segundoApellido = persona.segundoApellido;
        personaProDto.isPersonaJuridica =
          persona.razonSocial !== null ? true : false;
        personaProDto.razonSocial = persona.razonSocial;
        personaProDto.tipoIdentificacion = persona.tipoIdentificacion;
        personaProDto.identificacion = persona.identificacion;
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return personaProDto;
  }

  /**
   * Genera DTO bovino
   * @param bovino
   * @returns
   */
  static generaRespuestaBovinaDto(bovino: BovinoClass): PecuarioBovinoDto {
    const bovinoDto = new PecuarioBovinoDto();
    try {
      if (bovino !== null) {
        bovinoDto.isBovinoRegistroProduccion = bovino !== null ? true : false;
        bovinoDto.terneros = bovino.ternero;
        bovinoDto.toretes = bovino.torete;
        bovinoDto.toros = bovino.toro;
        bovinoDto.subtotalMachos = bovino.subtotalMacho;
        bovinoDto.terneras = bovino.ternera;
        bovinoDto.vaconas = bovino.vacona;
        bovinoDto.vacasEnProduccion = bovino.vacasEnProdu;
        bovinoDto.vacasSecas = bovino.vacasSeca;
        bovinoDto.subtotalHembras = bovino.subtotalHembra;
        bovinoDto.totalGanado = bovino.totalGanado;
        bovinoDto.propositoParaLechePropio = bovino.propParaLechePropio;
        bovinoDto.propositoParaCarnePropio = bovino.propParaCarnePropio;
        bovinoDto.doblePropositoPropio = bovino.doblePropPropio;
        bovinoDto.subtotalPropio = bovino.subtotalPropio;
        bovinoDto.propositoParaLecheAjeno = bovino.propParaLecheAjeno;
        bovinoDto.propositoParaCarneAjeno = bovino.propParaCarneAjeno;
        bovinoDto.doblePropositoAjeno = bovino.doblePropAjeno;
        bovinoDto.subtotalAjenos = bovino.subtotalAjeno;
        bovinoDto.noSabeProposito = bovino.noSabeProp;
        bovinoDto.totalGanadoProposito = bovino.totalGanadoProp;
        bovinoDto.isVacaOrdeniadaAyer = bovino.isVacaOrdeniadaAyer;
        bovinoDto.litrosLecheObtenido = bovino.litrosLecheObtenido;
        bovinoDto.principalFormaReproduccion = bovino.prinFormaReproduccion;
        bovinoDto.isVacunaBrucelosis = bovino.isVacunaBrucelosi;
        bovinoDto.isVacunaCarbunco = bovino.isVacunaCarbunco;
        bovinoDto.isVacunaFiebreAftosa = bovino.isVacunaFiebreAftosa;
        bovinoDto.isVacunaIBR = bovino.isVacunaIbr;
        bovinoDto.isVacunaPapilomatosisBovina = bovino.isVacunaPapilomatosis;
        bovinoDto.isNingunaVacuna = bovino.isNingunaVacuna;
        bovinoDto.isNoSabeVacuna = bovino.isNoSabeVacuna;
        bovinoDto.isOtraVacuna = bovino.otraVacuna !== null ? true : false;
        bovinoDto.otraVacuna = bovino.otraVacuna;
        bovinoDto.principalProduccionGanado = bovino.prinProduGanado;
        bovinoDto.ordeniadora = bovino.ordeniadora;
        bovinoDto.tanqueEnfriamiento = bovino.tanqueEnfriamiento;
        bovinoDto.isDescansoAlimentoBovino =
          bovino.galponesNumero !== null ? true : false;
        bovinoDto.numeroGalpones = bovino.galponesNumero;
        bovinoDto.capacidadTotalExplotacion = bovino.capacidadTotalExplo;
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return bovinoDto;
  }

  /**
   * Genera DTO Porcino
   * @param porcino
   * @returns
   */
  static generaRespuestaPorcinoDto(porcino: PorcinoClass): PecuarioPorcinoDto {
    const porcinoDto = new PecuarioPorcinoDto();
    try {
      if (porcino !== null) {
        porcinoDto.isLlevaRegistroPorcino = porcino !== null ? true : false;
        porcinoDto.menos2MesMachoPorcino = porcino.menosDosMesMachoPor;
        porcinoDto.menos2MesesHembrasPorcino = porcino.menosDosMesHembraPor;
        porcinoDto.mas2MesMachoPorcino = porcino.masDosMesMachoPor;
        porcinoDto.mas2MesHembraPorcino = porcino.masDosMesHembraPor;
        porcinoDto.totalMachoPorcino = porcino.totalMachoPor;
        porcinoDto.totalHembraPorcino = porcino.totalHembraPor;
        porcinoDto.reproductorMachoPorcino = porcino.reproductorMachoPor;
        porcinoDto.reproductorHembraPorcino = porcino.reproductorHembraPor;
        porcinoDto.propioMachoPorcino = porcino.propioMachoPor;
        porcinoDto.propioHembraPorcino = porcino.propioHembraPor;
        porcinoDto.fuenteReprodruccionPorcina = porcino.fuenteReprodruccionPor;
        porcinoDto.isPestePorcinaClasica = porcino.isPestePorClasica;
        porcinoDto.isColibacilosisDiarrea = porcino.isColibacilosisDiarrea;
        porcinoDto.isPasteurellaNeumonia = porcino.isPasteurellaNeumonia;
        porcinoDto.isNeumoniaPorcinaEnzootica = porcino.isNeumoniaPorEnzootica;
        porcinoDto.isParvovirusMoquera = porcino.isParvovirusMoquera;
        porcinoDto.isFiebreAftosa = porcino.isFiebreAftosa;
        porcinoDto.isOtra = porcino.isOtra;
        porcinoDto.isNinguna = porcino.isNinguna;
        porcinoDto.isNoSabeNoResponde = porcino.isNoSabeNoResponde;
        porcinoDto.isDescansoAlimentoPorcino =
          porcino.galponExistentePor !== null ? true : false;
        porcinoDto.galponExistentePorcino = porcino.galponExistentePor;
        porcinoDto.capacidadExplotacionCerdos = porcino.capaciExplotCerdo;
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return porcinoDto;
  }

  /**
   * Genera DTO pollo
   * @param pollo
   * @returns
   */
  static generaRespuestaPolloDto(pollo: PolloClass): PecuarioPolloDto {
    const polloDto = new PecuarioPolloDto();
    try {
      if (pollo !== null) {
        polloDto.isLlevaRegistroPollo = pollo !== null ? true : false;
        polloDto.isNewcastleEnfermedad = pollo.isNewcastleEnfer;
        polloDto.isSalmonellaEnfermedad = pollo.isSalmonellaEnfer;
        polloDto.isGumboroEnfermedad = pollo.isGumboroEnfer;
        polloDto.isTRTEnfermedad = pollo.isTrtEnfer;
        polloDto.isBronquitisEnfermedad = pollo.isBronquitisEnfer;
        polloDto.isMycoplasmaEnfermedad = pollo.isMycoplasmaEnfer;
        polloDto.isLlaringotraqueitisEnfermedad = pollo.isLlaringotraqueitisEnf;
        polloDto.isNingunaEnfermedad = pollo.isNingunaEnfer;
        polloDto.isOtrasEnfermedad = pollo.otraEnfer !== null ? true : false;
        polloDto.otraEnfermedad = pollo.otraEnfer;
        polloDto.isPollosCorresponde = pollo.isPolloCorresponde;
        polloDto.numAvesTraspatio = pollo.numAvesTraspatio;
        polloDto.numBroilers = pollo.numBroiler;
        polloDto.numReproLivianos = pollo.numReproLiviano;
        polloDto.numReproPesados = pollo.numReproPesado;
        polloDto.numPonedoras = pollo.numPonedora;
        polloDto.numCiclosBroilers = pollo.numCiclosBroiler;
        polloDto.numCiclosReproPesados = pollo.numCiclosReproPesado;
        polloDto.numCiclosReproLivianos = pollo.numCiclosReproLiviano;
        polloDto.numCiclosPonedoras = pollo.numCiclosPonedora;
        polloDto.razonNoRegistro = pollo.razonNoRegistro;
        polloDto.otraRazonNoRegistro = pollo.otraRazonNoRegistro;
        polloDto.galponesPollos = pollo.galponesPollo;
        polloDto.explotacionPollos = pollo.explotacionPollo;
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return polloDto;
  }

  /**
   * Genera DTO pecuario otro
   * @param pecOtro
   * @returns
   */
  static generaRespuestaPecuarioOtroDto(
    pecOtro: PecuarioOtroClass,
  ): PecuarioOtroDto {
    const pecOtroDto = new PecuarioOtroDto();
    try {
      if (pecOtro !== null) {
        pecOtroDto.isGanadoOvino = pecOtro.ganadoOvino !== null ? true : false;
        pecOtroDto.ganadoOvino = pecOtro.ganadoOvino;
        pecOtroDto.isGanadoCaprino =
          pecOtro.ganadoCaprino !== null ? true : false;
        pecOtroDto.ganadoCaprino = pecOtro.ganadoCaprino;
        pecOtroDto.isGanadoCaballar =
          pecOtro.ganadoCaballar !== null ? true : false;
        pecOtroDto.ganadoCaballar = pecOtro.ganadoCaballar;
        pecOtroDto.isGanadoMular = pecOtro.ganadoMular !== null ? true : false;
        pecOtroDto.ganadoMular = pecOtro.ganadoMular;
        pecOtroDto.isAsnos = pecOtro.ganadoAsno !== null ? true : false;
        pecOtroDto.ganadoAsnos = pecOtro.ganadoAsno;
        pecOtroDto.isColmenasAbejasMeliferas =
          pecOtro.colmenaAbejaMelifera !== null ? true : false;
        pecOtroDto.colmenasAbejasMeliferas = pecOtro.colmenaAbejaMelifera;
        pecOtroDto.isColmenasAbejasMeliponas =
          pecOtro.colmenaAbejaMelipona !== null ? true : false;
        pecOtroDto.colmenasAbejasMeliponas = pecOtro.colmenaAbejaMelipona;
        pecOtroDto.isAlpacas = pecOtro.alpaca !== null ? true : false;
        pecOtroDto.alpacas = pecOtro.alpaca;
        pecOtroDto.isLlamas = pecOtro.llama !== null ? true : false;
        pecOtroDto.llamas = pecOtro.llama;
        pecOtroDto.isCuyes = pecOtro.cuy !== null ? true : false;
        pecOtroDto.cuyes = pecOtro.cuy;
        pecOtroDto.isConejos = pecOtro.conejo !== null ? true : false;
        pecOtroDto.conejos = pecOtro.conejo;
        pecOtroDto.isPavos = pecOtro.pavo !== null ? true : false;
        pecOtroDto.pavos = pecOtro.pavo;
        pecOtroDto.isAvestruces = pecOtro.avestruce !== null ? true : false;
        pecOtroDto.avestruces = pecOtro.avestruce;
        pecOtroDto.isCodornices = pecOtro.codornice !== null ? true : false;
        pecOtroDto.codornices = pecOtro.codornice;
        pecOtroDto.isPatos = pecOtro.pato !== null ? true : false;
        pecOtroDto.patos = pecOtro.pato;
        pecOtroDto.isOtrasEspecies =
          pecOtro.otraEspecie !== null ? true : false;
        pecOtroDto.otraEspecieNombre = pecOtro.otraEspecieNombre;
        pecOtroDto.otrasEspecies = pecOtro.otraEspecie;
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return pecOtroDto;
  }

  /**
   * Genera DTO persona informante
   * @param persona
   * @returns
   */
  static generaRespuestaPersonaDtoInformante(
    persona: PersonaClass,
  ): PersonaNaturalDto {
    const personaDto = new PersonaNaturalDto();
    try {
      if (persona !== null) {
        personaDto.primerNombre = persona.primerNombre;
        personaDto.segundoNombre = persona.segundoNombre;
        personaDto.primerApellido = persona.primerApellido;
        personaDto.segundoApellido = persona.segundoApellido;
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return personaDto;
  }

  static estadoEliminado(usuarioId: number, regFecha: Date): BoletaEstado {
    return {
      actFecha: new Date(),
      actUsuario: usuarioId,
      eliminado: true,
      estadoBoleta: 12,
      regFecha: regFecha,
    } as BoletaEstado;
  }
}
