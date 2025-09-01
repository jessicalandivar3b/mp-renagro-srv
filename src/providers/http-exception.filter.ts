/* eslint-disable prettier/prettier */
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiUtils } from 'utils/api.utils';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  async catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const reponseApiExeption = JSON.parse(
      JSON.stringify(exception.getResponse()),
    );

    const metodo = this.metodoDesdeStackTrace(exception.stack||"");
    const usuarioToken = ApiUtils.recuperaUsuarioToken(request);

    const respuestaError = {
      user: usuarioToken.username,
      url: request.path,
      status: status,
      success: false,
      message: reponseApiExeption.message || exception.message,
      methodName: metodo,
    };

    console.log(respuestaError);
    response.status(status).json(respuestaError);
  }
  /**
   * Obtener ruta donde se lanza la exepcion
   * @param stackTrace
   * @returns
   */
  private metodoDesdeStackTrace(stackTrace: string): string {
    const match = stackTrace.match(/at (.+?) \(/);
    return match ? match[1] : 'No se pudo determinar el nombre del método';
  }
}
