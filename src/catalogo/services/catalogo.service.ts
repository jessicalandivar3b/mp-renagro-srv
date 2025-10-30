import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpServiceApi } from '../../utils/http.service';
import { ListaItem } from '../utils/ListaItem';
import {
  ResponseCanton,
  ResponseCatalogo,
  ResponseParroquia,
  ResponseProvincia,
} from '../utils/catalogo.interfaces';

@Injectable()
export class CatalogoService {
  constructor(
    private httpServiceApi: HttpServiceApi,
    private configService: ConfigService,
  ) { }
  private listaIds = [
    7, 8, 132, 139, 145, 146, 147, 148, 154, 161, 177, 187, 188, 190, 192, 194,
    234, 431, 432, 444, 456, 464, 466, 469, 504, 505, 507, 509, 510, 511, 512,
    513, 514, 515, 516, 517, 518, 519, 520, 521, 522, 523, 524, 525, 527,
  ];

  private items: ListaItem[] = [];
  private authToken: string = '';

  /**
   * Listado de los valores de los catalogos
   * @returns ListaItem[]
   */
  public async findAll(accessToken: string): Promise<ListaItem[]> {
    try {
      this.authToken = accessToken;
      await this.descargarCatalogos();
      console.log('Se ha recuperado ' + this.items.length + ' registros.');
      return this.items;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Descarga los catalogos y genera el listado general
   * @returns Retorna Catalogo de cada id
   */
  private async descargarCatalogos() {
    try {
      //Catalogos generales
      const header = {
        Authorization: this.authToken,
      };
      var urlApi = this.configService.get<string>('URL_API_CATALOGOS');
      var service = this.configService.get<string>('SERVICE_PATH_CAT_ID');
      if (urlApi === undefined || service === undefined) {
        throw new HttpException("service o urlApi indefinido", HttpStatus.INTERNAL_SERVER_ERROR
        );
      }
      const itemsCatalogos: ListaItem[] = [];
      await Promise.all(
        this.listaIds.map(async (id) => {
          const response = await this.httpServiceApi.get(
            (urlApi || "") + (service || "") + id,
            header,
          );
          const responseCatalogo: ResponseCatalogo = response;
          responseCatalogo.catalogos.forEach(function (item) {
            let listaItem: ListaItem = new ListaItem();
            listaItem.grupo = responseCatalogo.tipcat_id.toString();
            listaItem.descripcionGrupo = responseCatalogo.tipcat_nombre;
            listaItem.codigo = item.cat_id_hijo.toString();
            listaItem.descripcion = item.cat_nombre_hijo;
            listaItem.padre = item.cat_id_padre.toString();
            itemsCatalogos.push(listaItem);
          });
        }),
      );
      //Catalogos provincias
      urlApi = this.configService.get<string>('URL_API_SERVICIOS');
      service = this.configService.get<string>(
        'SERVICE_PATH_CATA_UBI_FIND_ALL',

      );
      if (urlApi === undefined || service === undefined) {
        throw new HttpException("service o urlApi indefinido", HttpStatus.INTERNAL_SERVER_ERROR
        );
      }
      const response = await this.httpServiceApi.get((urlApi || "") + (service || ""), header);
      const catalogosList: ResponseProvincia[] = response; //[]
      await Promise.all(
        catalogosList.map(async (prov) => {
          if (prov.ubi_id) {
            let listaItem: ListaItem = new ListaItem();
            listaItem.grupo = 'PROV';
            listaItem.descripcionGrupo = 'PROVINCIA';
            listaItem.codigo = prov.ubi_id.toString();
            listaItem.descripcion = prov.pro_descripcion;
            listaItem.padre = '';
            listaItem.codigoEquivale = prov.pro_codigo;
            itemsCatalogos.push(listaItem);
            //Cantones
            var findCantonService = this.configService.get<string>(
              'SERVICE_PATH_CATA_UBI_FIND_CANT',
            );
            if (urlApi === undefined || findCantonService === undefined) {
              throw new HttpException("findCantonService o urlApi indefinido", HttpStatus.INTERNAL_SERVER_ERROR
              );
            }
            const responseCant = await this.httpServiceApi.get(
              urlApi + findCantonService + prov.ubi_id,
              header,
            );
            //const responseCantones: ResponseCanton = responseCant;
            const responseCantones: ResponseCanton = {
              cantones: responseCant.cantonces,
            };
            await Promise.all(
              responseCantones.cantones.map(async (cant) => {
                let listaItem: ListaItem = new ListaItem();
                listaItem.grupo = 'CANT';
                listaItem.descripcionGrupo = 'CANTON';
                listaItem.codigo = cant.ubi_id.toString();
                listaItem.descripcion = cant.can_descripcion;
                listaItem.padre = prov.ubi_id.toString();
                listaItem.codigoEquivale = cant.can_codigo;
                itemsCatalogos.push(listaItem);
                //Parroquias
                var findUbiParr = this.configService.get<string>(
                  'SERVICE_PATH_CATA_UBI_FIND_PARR',
                );
                if (urlApi === undefined || findUbiParr === undefined) {
                  throw new HttpException("findUbiParr o urlApi indefinido", HttpStatus.INTERNAL_SERVER_ERROR
                  );
                }
                const responseParr = await this.httpServiceApi.get(
                  urlApi + findUbiParr + cant.ubi_id,
                  header,
                );
                const responseParroquias: ResponseParroquia = responseParr;
                responseParroquias.parroquias.map((parr) => {
                  let listaItem: ListaItem = new ListaItem();
                  listaItem.grupo = 'PARR';
                  listaItem.descripcionGrupo = 'PARROQUIA';
                  listaItem.codigo = parr.ubi_id.toString();
                  listaItem.descripcion = parr.par_descripcion;
                  listaItem.padre = cant.ubi_id.toString();
                  listaItem.codigoEquivale = parr.par_codigo;
                  itemsCatalogos.push(listaItem);
                });
              }),
            );
          }
        }),
      );
      //unir catalogos
      this.items = itemsCatalogos;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
