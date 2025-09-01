import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'cultivos' })
export class CultivoEntity extends BaseEntity {

  @PrimaryGeneratedColumn('increment', { name: 'cul_id' })
  id: number;
  @Column({ name: 'cul_forma_cultivar', nullable: true })
  formaCultivar: string;
  @Column({ name: 'cul_cultivo_asociado', nullable: true })
  cultivoAsociado: string;
  @Column({ name: 'cul_is_certificacion_organica', nullable: true })
  isCertificacionOrganica: boolean;
  @Column({ name: 'cul_is_control_plagas_organico', nullable: true })
  isControlPlagasOrganico: boolean;
  @Column({ name: 'cul_is_control_plagas_quimico', nullable: true })
  isControlPlagasQuimico: boolean;
  @Column({ name: 'cul_is_lleva_registro_prod', nullable: true })
  isLlevaRegistroProd: boolean;
  @Column({ name: 'cul_is_seguro_agricola', nullable: true })
  isSeguroAgricola: boolean;
  @Column({ name: 'cul_is_uso_fert_organico', nullable: true })
  isUsoFertOrganico: boolean;
  @Column({ name: 'cul_is_uso_fert_quimico', nullable: true })
  isUsoFertQuimico: boolean;
  @Column({ name: 'cul_is_uso_material_vegetativo', nullable: true })
  isUsoMaterialVegetativo: boolean;
  @Column({ name: 'cul_is_uso_semilla_nativa_camp', nullable: true })
  isUsoSemillaNativaCamp: boolean;
  @Column({ name: 'cul_metodo_de_riego', nullable: true })
  metodoDeRiego: string;
  @Column({ name: 'cul_nombre_cultivo', nullable: true })
  nombreCultivo: string;
  @Column({ name: 'cul_otro_nombre_cultivo', nullable: true })
  otroNombreCultivo: string;
  @Column({ name: 'cul_sacos_de_urea_usado', nullable: true })
  sacosDeUreaUsado: number;
  @Column({ name: 'cul_superficie_plantada', type: "float8", nullable: true })
  superficiePlantada: number;
  @Column({ name: 'cul_superficie_plantada_unidad', nullable: true })
  superficiePlantadaUnidad: string;
  @Column({ name: 'cul_superficie_riego', type: "float8", nullable: true })
  superficieRiego: number;
  @Column({ name: 'cul_superficie_riego_unidad', nullable: true })
  superficieRiegoUnidad: string;
  //Relaciones a
  @Column({ name: 'ter_id', nullable: true })
  terId: number;
  //Auditoria
  @Column({ name: "cul_reg_usu", nullable: false })
  regUsuario: number;
  @Column({ name: "cul_act_fecha", type: 'timestamp', nullable: true })
  actfecha: Date = new Date();
  @Column({ name: "cul_act_usu", nullable: true })
  actUsuario: number;
  @Column({ name: "cul_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  regFecha: Date = new Date();
  @Column({ name: "cul_estado", nullable: true })
  estado: number;
  @Column({ name: "cul_eliminado", nullable: true })
  eliminado: boolean;
} 