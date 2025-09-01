import { HttpException, HttpStatus } from '@nestjs/common';
import { Parametros } from 'utils/parametros';
import { TerrenoDto } from '../dto/terreno.dto';
import { CultivoUtils } from './cultivo.utils';

export class TerrenoUtils {
  /**
   * Validar nombre de los cultivos
   * @param terrenos
   */
  static validarCultivosNombre(terrenos: TerrenoDto[]) {
    terrenos.forEach((item: TerrenoDto) => {
      CultivoUtils.cultivoNombreEquivalencia(item, 'nombreCultivo');
    });
  }

  /**
   * Validar nombre de cultivos forestales
   * @param terrenos
   */
  static validarForestalesNombres(terrenos: TerrenoDto[]) {
    terrenos.forEach((item: TerrenoDto) => {
      CultivoUtils.forestalNombreEquivalencia(item, 'nombreEspecieForestal');
    });
  }

  /**
   * Valida que exista solo un terreno principal
   * @param terrenos Lista de terrenos
   * @returns  Null si ok, error objeto si falla validacion
   */
  static validaTerrenos(terrenos: TerrenoDto[], key: string = null) {
    const terrenoUtils = new TerrenoUtils();
    let observaciones: string[] = [];
    let terrenosFiltra = terrenos.filter(
      (terr) => terr.isTerrenoPrincipal === true,
    );

    if (terrenosFiltra.length === 0) {
      observaciones.push(' Debe de seleccionar un terreno principal');
    }

    if (terrenosFiltra.length > 1) {
      observaciones.push(' Debe de seleccionar solo un terreno principal');
    }
    //Concatenar resultados
    observaciones = [
      ...observaciones,
      ...terrenoUtils.superficieTerreno(terrenos),
      ...terrenoUtils.superficieCultivo(terrenos),
      ...terrenoUtils.superficieForestal(terrenos),
    ];

    if (observaciones.length > 0) {
      throw new HttpException(
        (key || ' ') + observaciones.join('\n'),
        HttpStatus.BAD_REQUEST,
      );
    } else {
      return null;
    }
  }
  /**
   * Valida el tipo de dato de superficie segun la unidad seleccionada
   * @param terrenos
   * @returns
   */
  private superficieTerreno(terrenos: TerrenoDto[]): string[] {
    let obserSuperficie: string[] = [];
    terrenos.forEach((item) => {
      if (item.superficieUnidad === Parametros.COD_CATALOGO_OPC_M2) {
        if (!Number.isInteger(item.superficie)) {
          obserSuperficie.push(
            ' El valor ' +
              item.superficie +
              ' debe ser un número entero para superficie terreno.',
          );
        }
        if (item.superficie < 1 || item.superficie > 99999) {
          obserSuperficie.push(
            ' El valor ' +
              item.superficie +
              ' debe estar en el rango de 1 a 9999 para superficie terreno.',
          );
        }
      }
    });
    return obserSuperficie;
  }

  /**
   * Validar superficie de cultivos dentro de cada terreno
   * @param terrenos
   * @returns
   */
  private superficieCultivo(terrenos: TerrenoDto[]): string[] {
    try {
      let obserSuperficie: string[] = [];
      terrenos.forEach((item) => {
        item.cultivos.forEach((cultivo) => {
          if (
            cultivo.superficiePlantadaUnidad === Parametros.COD_CATALOGO_OPC_M2
          ) {
            if (!Number.isInteger(cultivo.superficiePlantada)) {
              obserSuperficie.push(
                ' El valor ' +
                  cultivo.superficiePlantada +
                  ' debe ser un número entero para superficie cultivo.',
              );
            }
          }
          if (
            cultivo.superficieRiegoUnidad === Parametros.COD_CATALOGO_OPC_M2
          ) {
            if (!Number.isInteger(cultivo.superficieRiego)) {
              obserSuperficie.push(
                ' El valor ' +
                  cultivo.superficieRiego +
                  ' debe ser un número entero para superficie cultivo riego.',
              );
            }
          }
        });
      });
      return obserSuperficie;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  /**
   * Validar superficie de cultivos foretales dentro de cada terreno
   * @param terrenos
   * @returns
   */
  private superficieForestal(terrenos: TerrenoDto[]): string[] {
    let obserSuperficie: string[] = [];
    terrenos.forEach((item) => {
      item.cultivosForestales.forEach((forestal) => {
        if (
          forestal.superficiePlantadaUnidad === Parametros.COD_CATALOGO_OPC_M2
        ) {
          if (!Number.isInteger(forestal.superficiePlantada)) {
            obserSuperficie.push(
              ' El valor ' +
                forestal.superficiePlantada +
                ' debe ser un número entero para superficie forestal.',
            );
          }
          if (
            forestal.superficiePlantada < 1 ||
            forestal.superficiePlantada > 99999
          ) {
            obserSuperficie.push(
              ' El valor ' +
                forestal.superficiePlantada +
                ' debe estar en el rango de 1 a 9999 para superficie forestal.',
            );
          }
        }
      });
    });
    return obserSuperficie;
  }
}
