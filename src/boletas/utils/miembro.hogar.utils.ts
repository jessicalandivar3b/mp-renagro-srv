import { HttpException, HttpStatus } from '@nestjs/common';
import { Parametros } from 'utils/parametros';
import { BoletaDto } from '../dto/boleta.dto';
import { MiembroHogarDto } from '../dto/miembro.hogar.dto';
import { IdentificacionUtil } from './identificacion.utils';

export class MiembroHogarUtils {
  /**
   * Validaciones para miembro hogar
   * @param body
   */
  static validarMiembroHogar(body:BoletaDto) {
    const miembroHogar = new MiembroHogarUtils();
    miembroHogar.validarInstruccion(body.miembroHogar);
    miembroHogar.validarIdentificacionMiembro(body.miembroHogar);
  }
  /**
   * Valida identificacion de los miembros
   * @param body
   */
  private validarIdentificacionMiembro(body: MiembroHogarDto[]) {
    try {
      body.forEach((miembro) => {
        IdentificacionUtil.validarIdentificacion(
          miembro.identificacion,
          miembro.tipoIdentificacion,
        );
      });
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Valida el nivel de instruccion CAP 08 - 8.2.1.10.2
   * @param body
   */
  private validarInstruccion(body: MiembroHogarDto[]) {
    try {
      const observaciones: string[] = [];
      body.forEach((miembro, index) => {
        if (
          miembro.nivelInstruccion === Parametros.COD_CAT_OPC_CENTRO_ALFA &&
          miembro.anioMasAltoAprobado > Parametros.NIVEL_CENTRO_ALFABE
        )
          //consultar catalogo por renagro
          observaciones.push(
            index +
              ' El nivel del centro de alfabetización debe ser de un valor menor o igual a ' +
              Parametros.NIVEL_CENTRO_ALFABE,
          );
        if (
          miembro.nivelInstruccion === Parametros.COD_CAT_OPC_JARDIN_INFA &&
          miembro.anioMasAltoAprobado > 3
        )
          observaciones.push(
            index +
              ' El nivel del Jardin de Infantes debe ser un valor menor o igual a 3.',
          );
        if (
          miembro.nivelInstruccion === Parametros.COD_CAT_OPC_PRIMARIA &&
          miembro.anioMasAltoAprobado > 6
        )
          observaciones.push(
            index +
              ' El nivel de Primaria debe ser un valor menor o igual a 6.',
          );
        if (
          miembro.nivelInstruccion === Parametros.COD_CAT_OPC_EDU_BASICA &&
          miembro.anioMasAltoAprobado > 10
        )
          observaciones.push(
            index +
              ' El nivel de Educación Básica debe ser menor o igual a 10.',
          );
        if (
          miembro.nivelInstruccion === Parametros.COD_CAT_OPC_SECUNDARIA &&
          miembro.anioMasAltoAprobado > 6
        )
          observaciones.push(
            index + ' El nivel de Secundaria debe ser menor o igual a 6.',
          );
        if (
          miembro.nivelInstruccion === Parametros.COD_CAT_OPC_BACHILLE &&
          miembro.anioMasAltoAprobado > 3
        )
          observaciones.push(
            index +
              ' El nivel de Educacion media/bachillerato debe ser menor o igual a 3.',
          );
        if (
          miembro.nivelInstruccion === Parametros.COD_CAT_OPC_TERCER_NIV &&
          miembro.anioMasAltoAprobado > 6
        )
          observaciones.push(
            index + ' El nivel de Tercer Nivel debe ser menor po igual a 6.',
          );
        if (
          miembro.nivelInstruccion === Parametros.COD_CAT_OPC_POSGRADO &&
          miembro.anioMasAltoAprobado > 4
        )
          observaciones.push(
            index + ' El nivel Posgrado debe ser menor o igual a 4.',
          );
      });
      if (observaciones.length > 0) {
        throw new HttpException(
          observaciones.join('\n'),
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
   * Tranforma la identificacion del miembro hogar sin identificacion a 9999999999
   * si no hogar > 1
   * @param obj
   * @returns
   */
  static transformaValorIdentiASinRegistro(obj: BoletaDto) {
    try {
      return obj.miembroHogar.map((miembro) => {
        if (
          miembro.tipoIdentificacion === Parametros.TIPO_IDEN_SIN_INFO &&
          miembro.noHogar > 1
        )
          miembro.identificacion = Parametros.VALOR_SIN_INFO;
        return miembro;
      });
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
