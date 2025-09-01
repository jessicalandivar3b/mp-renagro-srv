import { HttpService } from '@nestjs/axios';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { AxiosError } from 'axios';
import { AxiosRequestConfig } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';

@Injectable()
export class HttpServiceApi {
  constructor(private httpService: HttpService) {}

  /**
   * Consumir Servicios POST
   * @param url URL de Servicio
   * @param data Objeto a enviar
   * @param headers header - Opcional
   * @returns response.data
   */
  public async post(url: string, data: any, headers: any = {}) {
    const requestConfig: AxiosRequestConfig = {
      headers: headers,
    };
    const response = await firstValueFrom(
      this.httpService.post(url, data, requestConfig).pipe(
        catchError((error: AxiosError) => {
          const dataError = this.errorApi(error);
          throw new HttpException(
            dataError.mensaje + ' - ' + url,
            dataError.status,
          );
        }),
      ),
    );
    return response.data;
  }
  /**
   * Consumir Servicios GET
   * @param url URL de Servicio
   * @param headers Header - Opcional
   * @returns response.data
   */
  public async get(url: string, headers: any = {}) {
    const requestConfig: AxiosRequestConfig = {
      headers: headers,
    };
    const response = await firstValueFrom(
      this.httpService.get(url, requestConfig).pipe(
        catchError((error: AxiosError) => {
          const dataError = this.errorApi(error);
          throw new HttpException(
            dataError.mensaje + ' - ' + url,
            dataError.status,
          );
        }),
      ),
    );
    return response.data;
  }

  private errorApi(error: any) {
    try {
      let respError = {
        mensaje: error.message,
        status: error.status || HttpStatus.BAD_REQUEST,
      };
      if (error.response !== undefined) {
        if (error.response.data !== undefined) {
          console.log(error.response.data);
          respError.mensaje = error.response.data.message;
        }
      }
      return respError;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
