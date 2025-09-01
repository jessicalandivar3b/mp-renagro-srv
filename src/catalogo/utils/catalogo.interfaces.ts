import { ListaEquivalencia } from './ListaEquivalencia';
import { ListaItem } from './ListaItem';

export interface ResponseToken {
  accessToken: string;
}

export interface ResponseCatalogoItem {
  cat_id_hijo: number;
  cat_nombre_hijo: string;
  cat_id_padre: number;
}

export interface ResponseCatalogo {
  tipcat_id: number;
  tipcat_nombre: string;
  catalogos: ResponseCatalogoItem[];
}

export interface ResponseProvincia {
  pro_descripcion: string;
  ubi_id: number;
  pro_codigo: string;
}

export interface ResponseCantonItem {
  can_descripcion: string;
  ubi_id: number;
  can_codigo: string;
}

export interface ResponseCanton {
  cantones: ResponseCantonItem[];
}

export interface ResponseParroquiaItem {
  par_descripcion: string;
  ubi_id: number;
  par_codigo: string;
}

export interface ResponseParroquia {
  parroquias: ResponseParroquiaItem[];
}

/**
 * Uso de Data catalogos desde JSON
 */
export interface DataJSON {
  items: ListaItem[];
  equivalencias: ListaEquivalencia[];
}
