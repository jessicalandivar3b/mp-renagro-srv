import { HttpException, HttpStatus } from '@nestjs/common';
import { CatalogoUtils } from 'catalogo/utils/catalogo.utils';
import { Parametros } from '../../utils/parametros';
import { TerrenoDto } from '../dto/terreno.dto';

/**
 * Utils para nombre de cultivos
 */
export class CultivoUtils {
  /**
   * Actuzaliza propiedad equivalencia y valida catalogo para nombreCultivoForestal
   * @param obj TerrenoDto
   * @param property Nombre de propiedad -> nombreCultivoForestal
   * @returns Array CultivoDto actualizado y validado los catalogos para nombre cultivo forestal
   */
  static forestalNombreEquivalencia(obj: TerrenoDto, property: string) {
    try {
      const objActualizado = obj.cultivosForestales.map((forestal) => {
        if (forestal.otroNombreEspecieForestal === null) {
          //Recupera grupo de cultivos
          const grupoCobertura = CultivoUtils.recuperaGrupoPorCobertura(
            obj.coberturaTierra,
          );

          //Valida catalogos para nombreCultivo propiedad
          CatalogoUtils.catalogoValidar(
            forestal.nombreEspecieForestal,
            property,
            grupoCobertura,
          );
        }
        return forestal;
      });
      return objActualizado;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  /**
   * Actuzaliza propiedad equivalencia y valida catalogo para nombreCultivo
   * @param obj TerrenoDto
   * @param property Nombre de propiedad -> nombreCultivo
   * @returns Array CultivoDto actualizado y validado los catalogos para nombre cultivo
   */
  static cultivoNombreEquivalencia(obj: TerrenoDto, property: string) {
    try {
      const objActualizado = obj.cultivos.map((cultivo) => {
        if (cultivo.otroNombreCultivo === undefined) {
          throw new HttpException(
            'otroNombreCultivo undefined',
            HttpStatus.INTERNAL_SERVER_ERROR,
          );
        }
        if (cultivo.otroNombreCultivo === null) {
          //Recupera grupo de cultivos
          const grupoCobertura = CultivoUtils.recuperaGrupoPorCobertura(
            obj.coberturaTierra,
          );

          // Valida catalogos para nombreCultivo propiedad si no es asociado
          if (cultivo.cultivoAsociado != Parametros.CULTIVO_ASOCIADO) {
            CatalogoUtils.catalogoValidar(
              cultivo.nombreCultivo,
              property,
              grupoCobertura,
            );
          }
        }
        return cultivo;
      });
      return objActualizado;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Recupera el grupo de nombre cultivo segun tipo cobertura
   * @param opcCobertura
   * @returns
   */
  static recuperaGrupoPorCobertura(opcCobertura: string): string {
    try {
      switch (opcCobertura) {
        case Parametros.CULTIVO_PERMANENTE:
          return Parametros.RENAGRO_CULTIVO_PERMANENTE;
        case Parametros.PASTOS_CULTIVADOS:
          return Parametros.RENAGRO_PASTOS_CULTIVADOS;
        case Parametros.PASTOS_NATURALES:
          return Parametros.RENAGRO_PASTOS_NATURALES;
        case Parametros.BOSQUES_PLANTADOS:
          return Parametros.RENAGRO_PLANTACIONES_FORESTALES;
        case Parametros.DESCANSO:
          return Parametros.RENAGRO_DESCANSO;
        case Parametros.BARBECHO:
          return Parametros.RENAGRO_BARBECHO;
        case Parametros.CULTIVO_TRANSITORIO:
          return Parametros.RENAGRO_CULTIVO_TRANSITORIO;
        case Parametros.CULTIVO_OTROS_USOS:
          return '';
        default:
          break;
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
