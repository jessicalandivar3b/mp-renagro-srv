import { HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import { ApiUtils } from '../../utils/api.utils';
import { ListaEquivalencia } from './ListaEquivalencia';
import { ListaItem } from './ListaItem';
import { DataJSON } from './catalogo.interfaces';

/**
 * Funciones de ayuda para catalogos
 */
export class CatalogoUtils {
  /**
   * Carga los catalogos desde un archivo estatico
   * @returns
   */
  private _cargaCatalogoDesdeArchivo(): DataJSON {
    try {
      var data: DataJSON;
      const cs = new ConfigService();
      const rutaCatalogo = cs.get<string>('RUTA_CATALOGO_JSON');
      if (rutaCatalogo === undefined) {
        throw new HttpException("No existe ruta catalogo", HttpStatus.INTERNAL_SERVER_ERROR);
      }
      ApiUtils.existeArchivo(rutaCatalogo);
      const contenido = fs.readFileSync(rutaCatalogo, 'utf-8');
      data = JSON.parse(contenido);
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return data;
  }

  /**
   *  Carga solo los items normales de los catalogos
   * @returns
   */
  static cargaItemsDesdeArchivo(): ListaItem[] {
    try {
      const catalogoUtils = new CatalogoUtils();
      const data: DataJSON = catalogoUtils._cargaCatalogoDesdeArchivo();
      return data.items;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Carga solo las equivalencias desde el archivo JSON
   * @returns
   */
  static cargaEquivalenciasDesdeArchivo(): ListaEquivalencia[] {
    try {
      const catalogoUtils = new CatalogoUtils();
      const data: DataJSON = catalogoUtils._cargaCatalogoDesdeArchivo();
      return data.equivalencias;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Validar que exista el catalogo
   * @param valor
   * @param key
   * @param grupo
   */
  static catalogoValidar(valor: string, key: string = "", grupo: string) {
    try {
      let items: ListaItem[] = CatalogoUtils.cargaItemsDesdeArchivo();
      const resultadoFiltrado: ListaItem[] = items.filter(
        (item) => item.codigo === valor && item.grupo === grupo,
      );
      if (resultadoFiltrado.length === 0) {
        throw new HttpException(
          (key || '') +
          ' Catalogo no encotrado ' +
          (grupo === null ? '' : 'grupo ' + grupo) +
          ' codigo ' +
          valor,
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  /**
   * Recupera descripcion por codigos
   * @param codigo
   * @returns
   */
  static recuperaDescripcionCultivos(codigo: string): string {
    var descripcion = 'Sin descripcion';
    try {
      if (codigo === null || codigo === '') {
        return descripcion;
      }
      let items: ListaItem[] = CatalogoUtils.cargaItemsDesdeArchivo();
      const resultadoFiltrado: ListaItem[] = items.filter(
        (item) =>
          item.codigo === codigo &&
          item.grupo !== 'PARR' &&
          item.grupo !== 'CANT' &&
          item.grupo !== 'PROV',
      );
      if (resultadoFiltrado.length === 1) {
        descripcion = resultadoFiltrado[0].descripcion;
      } else {
        descripcion = codigo;
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
    return descripcion;
  }

  /**
   * Recuperar descripcion del catalogo
   * @param codigo
   * @param grupo
   * @returns
   */
  static recuperarDescripcionCatalogo(
    codigo: string = '',
    grupo: string,
  ): string {
    var descripcion = 'Sin registro';
    try {
      if (codigo === '') {
        return descripcion;
      }
      let items: ListaItem[] = CatalogoUtils.cargaItemsDesdeArchivo();
      const resultadoFiltrado: ListaItem[] = items.filter(
        (item) => item.codigo === codigo && item.grupo === grupo,
      );
      if (resultadoFiltrado.length === 1) {
        descripcion = resultadoFiltrado[0].descripcion;
      } else {
        descripcion = codigo;
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
    return descripcion;
  }

  /**
   * Recupera el valor de equivalencia
   * @param grupo Valor de grupo de catalogo
   * @param codigo Valor de codigo de catalogo
   * @returns Valor de equivalencia
   */
  static recuperarEquivalenciaPorGrupoCodigo(
    grupo: string,
    codigo: string,
  ): string {
    try {
      if (!codigo) {
        return '';
      }
      let items: ListaItem[] = CatalogoUtils.cargaItemsDesdeArchivo();
      let itemsGrupo: ListaItem[] = items.filter(
        (item) => item.grupo === grupo && item.codigo === codigo,
      );
      if (itemsGrupo.length == 0) {
        throw new HttpException(
          'Equivalencia no definido G:' + grupo + ' C:' + codigo,
          HttpStatus.BAD_REQUEST,
        );
      }
      return itemsGrupo[0].codigoEquivale;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
