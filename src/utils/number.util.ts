import { HttpException, HttpStatus } from '@nestjs/common';

export class NumberUtil {
  /**
   *
   * @param value
   * @param decimales
   * @param key
   * @returns
   */
  static errNumber(value: any, decimales: number, key: string): string | null {
    try {
      if (typeof value !== 'number') {
        throw new HttpException(
          `${key} tipo ${typeof value} se espera number`,
          HttpStatus.BAD_REQUEST,
        );
      }
      if (decimales === null) {
        throw new HttpException(
          `NumberUtil.errNumber key-${key} decimales null`,
          HttpStatus.BAD_REQUEST,
        );
      }
      let valueStr = value.toString();
      let vdecimales = valueStr.split('.')[1];
      if (vdecimales && vdecimales.length > decimales) {
        throw new HttpException(
          `${key} decimales ${vdecimales.length} esperado ${decimales}`,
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
