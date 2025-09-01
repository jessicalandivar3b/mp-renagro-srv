import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "terrenos" })
export class TerrenoEntity extends BaseEntity {
  @PrimaryGeneratedColumn('increment', { name: "ter_id" })
  id: number;
  @Column({ name: "ter_acceso_tierra", nullable: true })
  accesoTierra: string;
  @Column({ name: "ter_cobertura_tierra", nullable: true })
  coberturaTierra: string;
  @Column({ name: "ter_is_cultivo_en_terreno", nullable: true })
  isCultivoEnTerreno: boolean;
  @Column({ name: "ter_is_infraestructura", nullable: true })
  isInfraestructura: boolean;
  @Column({ name: "ter_is_mano_de_obra", nullable: true })
  isManoDeObra: boolean;
  @Column({ name: "ter_is_maquinaria_implemento", nullable: true })
  isMaquinariaImplemento: boolean;
  @Column({ name: "ter_is_terreno_principal", nullable: true })
  isTerrenoPrincipal: boolean;
  @Column({ name: "ter_superficie", type: "float8", nullable: true })
  superficie: number;
  @Column({ name: "ter_superficie_unidad", nullable: true })
  superficieUnidad: string;
  @Column({ name: "ter_tenencia", nullable: true })
  tenencia: string;
  @Column({ name: "ter_terreno_numero", nullable: true })
  terrenoNumero: number;
  //ManyToOne -> Una Boleta tiene muchos terrenos
  @Column({ name: "bol_id", nullable: true })
  bolId: number;
  //Auditoria
  @Column({ name: "ter_reg_usu", nullable: false })
  regUsuario: number;
  @Column({ name: "ter_act_fecha", type: 'timestamp', nullable: true })
  actfecha: Date = new Date();;
  @Column({ name: "ter_act_usu", nullable: true })
  actUsuario: number;
  @Column({ name: "ter_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  regFecha: Date = new Date();
  @Column({ name: "ter_estado", nullable: true })
  estado: number;
  @Column({ name: "ter_eliminado", nullable: true })
  eliminado: boolean;
}