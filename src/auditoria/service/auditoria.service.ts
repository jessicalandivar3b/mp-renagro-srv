import { HttpService } from '@nestjs/axios';
import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { ApiUtils } from '../../utils/api.utils';
import { HttpServiceApi } from '../../utils/http.service';
import { AuditoriaInterface } from '../interface/auditoria.interface';
import { AuditoriaUtils } from '../utils/auditoria.utils';

@Injectable()
export class AuditoriaService {
  constructor(
    private configService: ConfigService,
    private httpServiceApi: HttpServiceApi,
  ) { }

  /**
   * Servicio estatico para llamar sin instanciar
   * @param request Request de AXIOS
   * @param operacion Tipo operacion
   * @param req JSON procesa
   * @param resp JSON response user
   * @param status status
   */
  static async servicio(
    request: Request,
    operacion: string,
    req: any,
    resp: any,
    status: string,
  ): Promise<AuditoriaInterface> {
    const configService = new ConfigService();
    const httpServiceApi = new HttpServiceApi(new HttpService());
    const instancia = new AuditoriaService(configService, httpServiceApi);
    return await instancia.create(request, operacion, req, resp, status);
  }

  /**
   * Guardar auditoria de response
   * @param request
   * @param operacion
   * @param req
   * @param resp
   * @param status
   */
  async create(
    request: Request,
    operacion: string,
    req: any,
    resp: any,
    status: string,
  ): Promise<AuditoriaInterface> {
    const usuarioToken = ApiUtils.recuperaUsuarioToken(request);
    try {
      const microBoletaApi = this.configService.get<string>('MICRO_BOLETA_API');
      const microAuditoriaCreate =
        microBoletaApi +
        this.configService.get<string>('MICRO_AUDITORIA_CREATE');

      const header = {
        'X-Api-Key': this.configService.get<string>('API_KEY_PROD'),
        Authorization: request.headers.authorization,
      };

      await this.httpServiceApi.post(
        microAuditoriaCreate,
        AuditoriaUtils.auditoriaEntity(
          usuarioToken.userId,
          operacion,
          request.path,
          req,
          resp,
          status,
        ),
        header,
      );
      return null;
    } catch (error) {
      return {
        mensaje: 'No se puede registrar el servicio de auditoria',
        error: error.message,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
      };
    }
  }
}
