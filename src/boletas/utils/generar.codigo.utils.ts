import { HttpException, HttpStatus } from '@nestjs/common';
import { CatalogoUtils } from 'catalogo/utils/catalogo.utils';
import { BoletaDto } from '../dto/boleta.dto';

export class GenerarCodigoUtil {
  /**
   * UPA codigo
   * @param body
   */
  static validarCodigoUPA(body:BoletaDto) {
    var upa = '';
    try {
      let parroquiaDpa = CatalogoUtils.recuperarEquivalenciaPorGrupoCodigo(
        'PARR',
        body.parroquia,
      );
      upa =
        //body.provincia?.padStart(3, '0') +
        parroquiaDpa +
        //body.poligono?.toString().padStart(3, '0') +
        body.numeroUPA?.toString().padStart(3, '0') 
        //body.codigoEncuestador?.toString().padStart(3, '0') +
        //body.numeroBoleta?.toString().padStart(3, '0');
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    /*if (body.codigoUPA !== upa) {
      throw new HttpException(
        'codigoUPA valores no concuerdan. Generado:' +
          upa +
          ' Recibido:' +
          body.codigoUPA,
        HttpStatus.BAD_REQUEST,
      );
    }*/
  }
  static generarCodigoUPA(body: BoletaDto): string {
    try {
      const parroquiaDpa = CatalogoUtils.recuperarEquivalenciaPorGrupoCodigo(
        'PARR',
        body.parroquia,
      );

      return (
        parroquiaDpa +
        //body.poligono?.toString().padStart(3, '0') +
        body.numeroUPA?.toString().padStart(3, '0') 
        //body.codigoEncuestador?.toString().padStart(3, '0') +
        //body.numeroBoleta?.toString().padStart(3, '0')
      );
    } catch (error) {
      throw new HttpException(
        error.message,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

