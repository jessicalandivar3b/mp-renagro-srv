import { BaseEntity, Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';


@Entity('boletas')
export class BoletaEntity extends BaseEntity {
  @PrimaryGeneratedColumn('increment', { name: "bol_id" })
  id: number;
  @Column({ name: "bol_arado", nullable: true })
  arado: string;
  @Column({ name: "bol_autoconsumo_agricola", nullable: true })
  autoconsumoAgricola: string;
  @Column({ name: "bol_autoconsumo_apicola", nullable: true })
  autoconsumoApicola: string;
  @Column({ name: "bol_autoconsumo_avicola", nullable: true })
  autoconsumoAvicola: string;
  @Column({ name: "bol_autoconsumo_bovina", nullable: true })
  autoconsumoBovina: string;
  @Column({ name: "bol_autoconsumo_cuyes_conejo", nullable: true })
  autoconsumoCuyesConejo: string;
  @Column({ name: "bol_autoconsumo_forestal", nullable: true })
  autoconsumoForestal: string;
  @Column({ name: "bol_autoconsumo_otras_ave", nullable: true })
  autoconsumoOtrasAve: string;
  @Column({ name: "bol_autoconsumo_ovino_caprino", nullable: true })
  autoconsumoOvinoCaprino: string;
  @Column({ name: "bol_autoconsumo_porcicola", nullable: true })
  autoconsumoPorcicola: string;
  @Column({ name: "bol_bomba_agua", nullable: true })
  bombaAgua: string;
  @Column({ name: "bol_bomba_estacionaria_fumiga", nullable: true })
  bombaEstacionariaFumiga: string;
  @Column({ name: "bol_bomba_mochila_motor", nullable: true })
  bombaMochilaMotor: string;
  @Column({ name: "bol_canton", nullable: true })
  canton: string;
  @Column({ name: "bol_canton_vive", nullable: true })
  cantonVive: string;
  @Column({ name: "bol_carreton", nullable: true })
  carreton: string;
  @Column({ name: "bol_codigo_encuestador", nullable: true })
  codigoEncuestador: number;
  @Column({ name: "bol_codigo_UPA", nullable: true })
  codigoUPA: string;
  @Column({ name: "bol_numero_UPA", nullable: true })
  numeroUPA: number;
  @Column({ name: "bol_comprador_agricola", nullable: true })
  compradorAgricola: string;
  @Column({ name: "bol_comprador_apicola", nullable: true })
  compradorApicola: string;
  @Column({ name: "bol_comprador_avicola", nullable: true })
  compradorAvicola: string;
  @Column({ name: "bol_comprador_bovina", nullable: true })
  compradorBovina: string;
  @Column({ name: "bol_comprador_cuyes_conejo", nullable: true })
  compradorCuyesConejo: string;
  @Column({ name: "bol_comprador_forestal", nullable: true })
  compradorForestal: string;
  @Column({ name: "bol_comprador_otras_ave", nullable: true })
  compradorOtrasAve: string;
  @Column({ name: "bol_comprador_ovino_caprino", nullable: true })
  compradorOvinoCaprino: string;
  @Column({ name: "bol_comprador_porcicola", nullable: true })
  compradorPorcicola: string;
  @Column({ name: "bol_cosechadora", nullable: true })
  cosechadora: string;
  @Column({ name: "bol_desgranadora", nullable: true })
  desgranadora: string;
  @Column({ name: "bol_direccion_email", nullable: true })
  direccionEmail: string;
  @Column({ name: "bol_distancia_al_domicilio", type: "float8", nullable: true })
  distanciaAlDomicilio: number;
  @Column({ name: "bol_empacadora", nullable: true })
  empacadora: string;
  @Column({ name: "bol_empacadora_forestal", nullable: true })
  empacadoraForestal: string;
  @Column({ name: "bol_enfardadora", nullable: true })
  enfardadora: string;
  @Column({ name: "bol_ensiladora", nullable: true })
  ensiladora: string;
  @Column({ name: "bol_estado_boleta", nullable: true })
  estadoBoleta: string;
  @Column({ name: "bol_exten_agricola_institu", nullable: true })
  extenAgricolaInstitu: string;
  @Column({ name: "bol_exten_agricola_recibida", nullable: true })
  extenAgricolaRecibida: string;
  @Column({ name: "bol_fangueadora", nullable: true })
  fangueadora: string;
  @Column({ name: "bol_fertilizadora", nullable: true })
  fertilizadora: string;
  @Column({ name: "bol_fuente_agua_riego", nullable: true })
  fuenteAguaRiego: string;
  @Column({ name: "bol_fumigadora", nullable: true })
  fumigadora: string;
  @Column({ name: "bol_id_levanta", nullable: true })
  idLevanta: string;
  @Column({ name: "bol_informante_relacion", nullable: true })
  informanteRelacion: string;
  @Column({ name: "bol_informante_telefono", nullable: true })
  informanteTelefono: string;
  @Column({ name: "bol_infraestructura_otra", nullable: true })
  infraestructuraOtra: string;
  @Column({ name: "bol_is_acc_riego", nullable: true })
  isAccRiego: boolean;
  @Column({ name: "bol_is_agri_familiar_camp", nullable: true })
  isAgriFamiliarCamp: boolean;
  @Column({ name: "bol_is_agua_otro_medio", nullable: true })
  isAguaOtroMedio: boolean;
  @Column({ name: "bol_is_agua_por_tuberia", nullable: true })
  isAguaPorTuberia: boolean;
  @Column({ name: "bol_is_asesoramiento_tecnico", nullable: true })
  isAsesoramientoTecnico: boolean;
  @Column({ name: "bol_is_asistencia_tecnica", nullable: true })
  isAsistenciaTecnica: boolean;
  @Column({ name: "bol_is_bodega", nullable: true })
  isBodega: boolean;
  @Column({ name: "bol_is_computadora", nullable: true })
  isComputadora: boolean;
  @Column({ name: "bol_is_construccion_secado", nullable: true })
  isConstruccionSecado: boolean;
  @Column({ name: "bol_is_credito", nullable: true })
  isCredito: boolean;
  @Column({ name: "bol_is_cuarto_maquinaria_riego", nullable: true })
  isCuartoMaquinariaRiego: boolean;
  @Column({ name: "bol_is_empacador", nullable: true })
  isEmpacador: boolean;
  @Column({ name: "bol_is_energia_electrica", nullable: true })
  isEnergiaElectrica: boolean;
  @Column({ name: "bol_is_espacio_comercio", nullable: true })
  isEspacioComercio: boolean;
  @Column({ name: "bol_is_gestion_financiamiento", nullable: true })
  isGestionFinanciamiento: boolean;
  @Column({ name: "bol_is_infraestructura", nullable: true })
  isInfraestructura: boolean;
  @Column({ name: "bol_is_infraestructura_ninguno", nullable: true })
  isInfraestructuraNinguno: boolean;
  @Column({ name: "bol_is_internet", nullable: true })
  isInternet: boolean;
  @Column({ name: "bol_is_invernadero", nullable: true })
  isInvernadero: boolean;
  @Column({ name: "bol_is_kit_agricola", nullable: true })
  isKitAgricola: boolean;
  @Column({ name: "bol_is_legalizacion_tierra", nullable: true })
  isLegalizacionTierra: boolean;
  @Column({ name: "bol_is_maquinaria", nullable: true })
  isMaquinaria: boolean;
  @Column({ name: "bol_is_ninguno", nullable: true })
  isNinguno: boolean;
  @Column({ name: "bol_is_pert_asociacion_coop", nullable: true })
  isPertAsociacionCoop: boolean;
  @Column({ name: "bol_is_reservorio", nullable: true })
  isReservorio: boolean;
  @Column({ name: "bol_is_servicio_higienico", nullable: true })
  isServicioHigienico: boolean;
  @Column({ name: "bol_is_silo", nullable: true })
  isSilo: boolean;
  @Column({ name: "bol_is_terreno_accede_riego", nullable: true })
  isTerrenoAccedeRiego: boolean;
  @Column({ name: "bol_is_tratamiento_de_agua", nullable: true })
  isTratamientosDeAgua: boolean;
  @Column({ name: "bol_is_vacuna_agrocalidad", nullable: true })
  isVacunaAgrocalidad: boolean;
  @Column({ name: "bol_latitud", type: "float8", nullable: true })
  latitud: number;
  @Column({ name: "bol_longitud", type: "float8", nullable: true })
  longitud: number;
  @Column({ name: "bol_manejo_residuo_agricola", nullable: true })
  manejoResiduoAgricola: string;
  @Column({ name: "bol_manejo_residuo_animal", nullable: true })
  manejoResiduoAnimal: string;
  @Column({ name: "bol_motocultor", nullable: true })
  motocultor: string;
  @Column({ name: "bol_motoguadania", nullable: true })
  motoguadania: string;
  @Column({ name: "bol_motosierra", nullable: true })
  motosierra: string;
  @Column({ name: "bol_necesidad_conocimiento", nullable: true })
  necesidadConocimiento: string;
  @Column({ name: "bol_nombre_asociacion_coop", nullable: true })
  nombreAsociacionCoop: string;
  @Column({ name: "bol_numero_boleta", nullable: true })
  numeroBoleta: number;
  @Column({ name: "bol_ocasional_hombre_numero", nullable: true })
  ocasionalHombreNumero: number;
  @Column({ name: "bol_ocasional_hombre_salario", nullable: true })
  ocasionalHombreSalario: number;
  @Column({ name: "bol_ocasional_mujer_numero", nullable: true })
  ocasionalMujerNumero: number;
  @Column({ name: "bol_ocasional_mujer_salario", nullable: true })
  ocasionalMujerSalario: number;
  @Column({ name: "bol_otro_beneficio_estado", nullable: true })
  otroBeneficioEstado: string;
  @Column({ name: "bol_otro_maquinaria_equipo", nullable: true })
  otroMaquinariaEquipo: string;
  @Column({ name: "bol_otro_maquinaria_equipo_acc", nullable: true })
  otroMaquinariaEquipoAcc: string;
  @Column({ name: "bol_parroquia", nullable: true })
  parroquia: string;
  @Column({ name: "bol_parroquia_vive", nullable: true })
  parroquiaVive: string;
  @Column({ name: "bol_permanente_hombre_numero", nullable: true })
  permanenteHombreNumero: number;
  @Column({ name: "bol_permanente_hombre_salario", nullable: true })
  permanenteHombreSalario: number;
  @Column({ name: "bol_permanente_mujer_numero", nullable: true })
  permanenteMujerNumero: number;
  @Column({ name: "bol_permanente_mujer_salario", nullable: true })
  permanenteMujerSalario: number;
  @Column({ name: "bol_persona_info_id", nullable: true })
  personaInfoId: number;
  @Column({ name: "bol_planta_electrica_termica", nullable: true })
  plantaElectricaTermica: string;
  @Column({ name: "bol_poligono", nullable: true })
  poligono: number;
  @Column({ name: "bol_prestamo_destino", nullable: true })
  prestamoDestino: string;
  @Column({ name: "bol_prestamo_fuente", nullable: true })
  prestamoFuente: string;
  @Column({ name: "bol_prestamo_negacion", nullable: true })
  prestamoNegacion: string;
  @Column({ name: "bol_prestamo_persona", nullable: true })
  prestamoPersona: string;
  @Column({ name: "bol_prestamo_razon_no_gestiono", nullable: true })
  prestamoRazonNoGestiono: string;
  @Column({ name: "bol_prin_manejo_envase", nullable: true })
  prinManejoEnvase: string;
  @Column({ name: "bol_provincia", nullable: true })
  provincia: string;
  @Column({ name: "bol_provincia_vive", nullable: true })
  provinciaVive: string;
  @Column({ name: "bol_rastra", nullable: true })
  rastra: string;
  @Column({ name: "bol_respuesta_negativa_miembro", nullable: true })
  respuestaNegativaMiembro: string;
  @Column({ name: "bol_romplow", nullable: true })
  romplow: string;
  @Column({ name: "bol_rotocultor", nullable: true })
  rotocultor: string;
  @Column({ name: "bol_secadora", nullable: true })
  secadora: string;
  @Column({ name: "bol_sector_muestreo", nullable: true })
  sectorMuestreo: string;
  @Column({ name: "bol_segadora", nullable: true })
  segadora: string;
  @Column({ name: "bol_sembradora", nullable: true })
  sembradora: string;
  @Column({ name: "bol_sistema_agua_riego", nullable: true })
  sistemaAguaRiego: string;
  @Column({ name: "bol_sitio_agricola", nullable: true })
  sitioAgricola: string;
  @Column({ name: "bol_sitio_apicola", nullable: true })
  sitioApicola: string;
  @Column({ name: "bol_sitio_avicola", nullable: true })
  sitioAvicola: string;
  @Column({ name: "bol_sitio_bovina", nullable: true })
  sitioBovina: string;
  @Column({ name: "bol_sitio_cuyes_conejo", nullable: true })
  sitioCuyesConejo: string;
  @Column({ name: "bol_sitio_forestal", nullable: true })
  sitioForestal: string;
  @Column({ name: "bol_sitio_otras_ave", nullable: true })
  sitioOtrasAve: string;
  @Column({ name: "bol_sitio_ovino_caprino", nullable: true })
  sitioOvinoCaprino: string;
  @Column({ name: "bol_sitio_porcicola", nullable: true })
  sitioPorcicola: string;
  @Column({ name: "bol_subsoladora", nullable: true })
  subsoladora: string;
  @Column({ name: "bol_surcadora", nullable: true })
  surcadora: string;
  @Column({ name: "bol_telefono_celular", nullable: true })
  telefonoCelular: string;
  @Column({ name: "bol_telefono_convencional", nullable: true })
  telefonoConvencional: string;
  @Column({ name: "bol_tipo_de_miembro", nullable: true })
  tipoDeMiembro: string;
  @Column({ name: "bol_tractor_forestal", nullable: true })
  tractorForestal: string;
  @Column({ name: "bol_tractor_jardin", nullable: true })
  tractorJardin: string;
  @Column({ name: "bol_tractor_oruga", nullable: true })
  tractorOruga: string;
  @Column({ name: "bol_tractor_rueda", nullable: true })
  tractorRueda: string;
  @Column({ name: "bol_trilladora", nullable: true })
  trilladora: string;
  @Column({ name: "bol_bomba_mochila", nullable: true })
  bombaMochila: string;
  @Column({ name: "bol_is_incorpora_abono", nullable: true })
  isIncorporaAbono: boolean;
  @Column({ name: "bol_is_evita_erosion", nullable: true })
  isEvitaErosion: boolean;
  @Column({ name: "bol_is_rota_cultivo", nullable: true })
  isRotaCultivo: boolean;
  @Column({ name: "bol_is_pastoreo_rotativo", nullable: true })
  isPastoreoRotativo: boolean;
  @Column({ name: "bol_is_no_realiza_mejora", nullable: true })
  isNoRealizaMejora: boolean;
  @Column({ name: "bol_is_otra_practica_mejora", nullable: true })
  isOtraPracticaMejora: boolean;
  @Column({ name: "bol_otra_practica_mejora", nullable: true })
  otraPracticaMejora: string;

  @Column({ name: "bol_manejo_res_animal_otro", nullable: true })
  otroManejoResiduoAnimal: string;
  @Column({ name: "bol_manejo_res_agricola_otro", nullable: true })
  otroManejoResiduoAgricola: string;
  @Column({ name: "bol_manejo_envase_otro", nullable: true })
  manejoEnvaseOtro: string;
  @Column({ name: "bol_otra_exten_agri_inst", nullable: true })
  otraExtencionAgricolaInstitucion: string;
  @Column({ name: "bol_otra_nece_conoci", nullable: true })
  otraNecesidadConocimientos: string;
  @Column({ name: "bol_otro_prest_fuen", nullable: true })
  otroPrestamoFuente: string;
  @Column({ name: "bol_otro_prest_dest", nullable: true })
  otroPrestamoDestino: string;
  @Column({ name: "bol_otro_prest_nega", nullable: true })
  otroPrestamoNegacion: string;
  @Column({ name: "bol_altitud", type: "float8", nullable: true })
  altitud: number;
  @Column({ name: "bol_otra_razon_no_ges_presta", nullable: true })
  otraRazonNoGestionoPrestamo: string;
  //Relaciones a 
  @Column({ name: "bov_id", nullable: true })
  bovId: number;
  @Column({ name: "peot_id", nullable: true })
  peotId: number;
  @Column({ name: "pol_id", nullable: true })
  polId: number;
  @Column({ name: "por_id", nullable: true })
  porId: number;
  @Column({ name: "per_id", nullable: true })
  perId: number;
  //Auditoria
  @Column({ name: "bol_reg_usu", nullable: false })
  regUsuario: number;
  @Column({ name: "bol_act_fecha", type: 'timestamp', nullable: true })
  actfecha: Date = new Date();;
  @Column({ name: "bol_act_usu", nullable: true })
  actUsuario: number;
  @Column({ name: "bol_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  regFecha: Date = new Date();
  @Column({ name: "bol_estado", nullable: true })
  estado: number;
  @Column({ name: "bol_eliminado", nullable: true })
  eliminado: boolean;
  //Adicionales
  @Column({ name: "usuario_cod", nullable: true })
  usuarioCod: string;

  @UpdateDateColumn({ name: "fecha_act", nullable: true })
  fechaAct: Date;

  @Column({ name: "activo", nullable: true })
  activo: boolean;

  @Column({ name: "fecha_inicio", nullable: true })
  fechaInicio: Date;

  @Column({ name: "fecha_fin", nullable: true })
  fechaFin: Date;
}


