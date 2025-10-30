import { HttpException, HttpStatus } from '@nestjs/common';
import { AuditoriaClass } from '../../boletas/utils/micro.entities.utils';

export class AuditoriaUtils {
  static auditoriaEntity(
    userId: number,
    operacion: string,
    servicio: string,
    req: any,
    resp: any,
    status: string,
  ): AuditoriaClass {
    const entidad = new AuditoriaClass();
    try {
      entidad.regUsuario = userId;
      entidad.operacion = operacion;
      entidad.servicio = servicio;
      entidad.regFecha = new Date();
      entidad.detalleReq = req;
      entidad.statusCode = status;
      entidad.detalleResp = resp;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return entidad;
  }
}
