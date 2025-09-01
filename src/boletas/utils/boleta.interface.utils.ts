/**
 * Interface para estado de entdidades
 */
export interface BoletaEstado {
  actUsuario: number;
  actFecha: Date;
  regFecha: Date;
  estadoBoleta: number;
  eliminado: boolean;
}

/**
 * Dinardap data 
 */
export class Dinardap {
  'nombreEntidad': string = '';
  'nui': string = '';
  'condicionCedulado': string = '';
  'conyuge': string = '';
  'estadoCivil': string = '';
  'fechaDefuncion': string = '';
  'fechaNacimiento': string = '';
  'edad': string = '';
  'lugarNacimiento': string = '';
  'nombre': string = '';
  'nacionalidad': string = '';
  'nombreMadre': string = '';
  'nombrePadre': string = '';
  'fechaInscripcionGenero': null;
  'genero': null;
  'lugarInscripcionGenero': null;
  'sexo': null;
  'instruccion': null;
  'numeroCasa': null;
  'calle': null;
  'codigoDomicilio': null;
  'domicilio': null;
  'origen': string = '';
  'statusCode': 200;
}
