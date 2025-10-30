import { HttpException, HttpStatus } from '@nestjs/common';
import { Parametros } from '../utils/parametros';

export class TextoUtils {
  /**
   * Validar que el campo sea alfanumerico,
   * retorna una .error = true si hay un problema en validacion
   * @param valor Valor a verificar
   * @returns Null si ok, error objeto si falla validacion
   */
  static alfanumerico(valor: string, key: string | null = null): null {
    try {
      valor = valor.replace(' ', '');
      const expresionRegular = new RegExp(Parametros.EXP_REGULAR_ALFANUM, 'g');
      valor = valor.replace(expresionRegular, '');
      if (valor.length > 0) {
        throw new HttpException(
          (key || ' ') + ' Caracteres no válidos: ' + valor,
          HttpStatus.BAD_REQUEST,
        );
      }
      return null;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  static texto(valor: string, key: string | null = null): null {
    try {
      valor = valor.replace(' ', '');
      const expresionRegular = new RegExp(Parametros.EXP_REGULAR_TEXTO, 'g');
      valor = valor.replace(expresionRegular, '');
      if (valor.length > 0) {
        throw new HttpException(
          (key || ' ') + ' Caracteres no válidos: ' + valor,
          HttpStatus.BAD_REQUEST,
        );
      }
      return null;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  static numeroTexto(valor: string, key: string | null = null): null {
    try {
      valor = valor.replace(' ', '');
      const expresionRegular = new RegExp(Parametros.EXP_REGULAR_NUMEROS, 'g');
      valor = valor.replace(expresionRegular, '');
      if (valor.length > 0) {
        throw new HttpException(
          (key || ' ') + ' Caracteres no válidos: ' + valor,
          HttpStatus.BAD_REQUEST,
        );
      }
      return null;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}