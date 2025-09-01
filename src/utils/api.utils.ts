import { HttpException, HttpStatus } from '@nestjs/common';
import { Request } from 'express';
import { existsSync } from 'fs';
import * as jwt from 'jsonwebtoken';
import { basename } from 'path';

interface UsuarioToken {
  username: string;
  userId: number;
  apliId: number;
  ipLan: string;
  ipWan: string;
  iat: number;
  exp: number;
}

/**
 * Funciones generales para API_RENAGRO
 */
export class ApiUtils {
  /**
   *
   * @param id puede
   * @param nombre
   * @param formato
   * @returns
   */
  /**
   * Genera el nombre del archivo a descargar junto con la fecha actual
   * @param nombre nombre del archivo
   * @param formato tipo excel o pdf u otro
   * @param id Identificador, puede ser null
   * @returns string con el nombre creado
   */
  static generaNombreArchivo(
    nombre: string,
    formato: string,
    id: number | null = null,
  ): string {
    try {
      const currentDate = new Date();
      const formattedDate = currentDate
        .toISOString()
        .slice(0, 10)
        .replace(/-/g, ''); // Formato: YYYYMMDD
      const formattedTime = `${currentDate.getHours()}${currentDate.getMinutes()}${currentDate.getSeconds()}`;

      // Concatenar el nombre con la fecha y hora
      const idPart = id !== null ? `_${id}` : '';
      //const fileName = `${nombre}${idPart}_${formattedDate}_${formattedTime}.${formato}`;
      const fileName = `${nombre}${idPart}_${formattedDate}_${formattedTime}.${formato}`;
      return fileName;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  /**
   * Recupera los datos del token
   * @param request
   * @returns
   */
  static recuperaUsuarioToken(request: Request): UsuarioToken {
    try {
      if (request.headers.authorization === undefined) {
        const usuarioToken: UsuarioToken = {
          username: 'desarollo user undefined',
          userId: 0,
          apliId: 0,
          ipLan: 'string',
          ipWan: 'string',
          iat: 500,
          exp: 500,
        };
        return usuarioToken;
      } else {
        const authorizationHeader = request.headers.authorization;
        const token = authorizationHeader.split(' ')[1];
        const decodedToken = jwt.decode(token);
        const usuarioToken: UsuarioToken = decodedToken as UsuarioToken;
        return usuarioToken;
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  /**
   * Validar que un archivo exista en server
   * @param pathFile Ruta del archivo
   */
  static existeArchivo(pathFile: string) {
    try {
      if (!existsSync(pathFile)) {
        throw new HttpException(
          `Archivo ${basename(
            pathFile,
          )} no fue encontrado en ${pathFile.replace(basename(pathFile), '')}`,
          HttpStatus.NOT_FOUND,
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
