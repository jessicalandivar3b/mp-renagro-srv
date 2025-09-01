/**
 * Parametros base de la aplicacion para usar en API
 */
export class Parametros {
  static OBJ_IS_NULL = 'El cuerpo de la solicitud JSON está vacío o NULL'
  static EXP_REGULAR_TEXTO: string = '[a-zA-Z ]';
  static EXP_REGULAR_ALFANUM: string = '[a-zA-Z0-9 ]';
  static EXP_REGULAR_NUMEROS: string = '[0-9.]';
  static COD_CATALOGO_OPC_M2: string = '4348';
  //Opciones para nivel de Instruccion
  static COD_CAT_OPC_CENTRO_ALFA: string = '1794';
  static NIVEL_CENTRO_ALFABE: number = 2; //Consultar catalogo validado por renagro
  static COD_CAT_OPC_JARDIN_INFA: string = '1795';
  static COD_CAT_OPC_PRIMARIA: string = '1796';
  static COD_CAT_OPC_EDU_BASICA: string = '1797';
  static COD_CAT_OPC_SECUNDARIA: string = '1798';
  static COD_CAT_OPC_BACHILLE: string = '1799';
  static COD_CAT_OPC_TERCER_NIV: string = '1801';
  static COD_CAT_OPC_POSGRADO: string = '1802';
  static MAX_LENGTH_GENERICO: number = 200;
  //Parametros para validar si catalogo es equivalencia
  static USA_EQUIVALENCIA: string = 'E:';
  //Parametro tipo identificacion
  static TIPO_IDEN_CEDULA: string = '69';
  static TIPO_IDEN_RUC: string = '72';
  static TIPO_IDEN_SIN_INFO: string = '71';
  static VALOR_SIN_INFO: string = '9999999999';
  //Parametros reportes
  static REP_LISTADO_UPAS: string = 'listadoUPA';
  static REP_LISTADO_CULTIVOS: string = 'listadoCultivos';
  static REP_LISTADO_FORESTALES: string = 'listadoForestales';
  //Parametros para cobertura tierra y nombre
  static CULTIVO_PERMANENTE: string = '650';
  static RENAGRO_CULTIVO_PERMANENTE: string = '509';

  static PASTOS_CULTIVADOS: string = '4341';
  static RENAGRO_PASTOS_CULTIVADOS: string = '510';

  static PASTOS_NATURALES: string = '4340';
  static RENAGRO_PASTOS_NATURALES: string = '511';

  static BOSQUES_PLANTADOS: string = '4342';
  static RENAGRO_PLANTACIONES_FORESTALES: string = '512';

  static DESCANSO: string = '4339';
  static RENAGRO_DESCANSO: string = '513';

  static BARBECHO: string = '651';
  static RENAGRO_BARBECHO: string = '514';

  static CULTIVO_TRANSITORIO: string = '652';
  static RENAGRO_CULTIVO_TRANSITORIO: string = '515';

  static CULTIVO_OTROS_USOS: string = '4343';

  static CULTIVO_ASOCIADO: string = '1518';
  //Parametros para longitud de coordenadas
  static MAX_DECIMAL_COORDENADA: number = 20;
}
