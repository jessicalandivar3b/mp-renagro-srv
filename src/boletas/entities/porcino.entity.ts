import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "porcinos" })
export class PorcinoEntity extends BaseEntity {

  @PrimaryGeneratedColumn('increment', { name: "por_id" })
  id: number;
  @Column({ name: "por_capaci_explot_cerdo", nullable: true })
  capaciExplotCerdo: number;
  @Column({ name: "por_fuente_reprodruccion_por", nullable: true })
  fuenteReprodruccionPor: string;
  @Column({ name: "por_galpon_existente_por", nullable: true })
  galponExistentePor: number;
  @Column({ name: "por_is_colibacilosis_diarrea", nullable: true })
  isColibacilosisDiarrea: boolean;
  @Column({ name: "por_is_fiebre_aftosa", nullable: true })
  isFiebreAftosa: boolean;
  @Column({ name: "por_is_neumonía_por_enzootica", nullable: true })
  isNeumoniaPorEnzootica: boolean;
  @Column({ name: "por_is_ninguna", nullable: true })
  isNinguna: boolean;
  @Column({ name: "por_is_no_sabe_no_responde", nullable: true })
  isNoSabeNoResponde: boolean;
  @Column({ name: "por_is_otra", nullable: true })
  isOtra: boolean;
  @Column({ name: "por_is_parvovirus_moquera", nullable: true })
  isParvovirusMoquera: boolean;
  @Column({ name: "por_is_pasteurella_neumonia", nullable: true })
  isPasteurellaNeumonia: boolean;
  @Column({ name: "por_is_peste_por_clasica", nullable: true })
  isPestePorClasica: boolean;
  @Column({ name: "por_mas_dos_mes_hembra_por", nullable: true })
  masDosMesHembraPor: number;
  @Column({ name: "por_mas_dos_mes_macho_por", nullable: true })
  masDosMesMachoPor: number;
  @Column({ name: "por_menos_dos_mes_hembra_por", nullable: true })
  menosDosMesHembraPor: number;
  @Column({ name: "por_menos_dos_mes_macho_por", nullable: true })
  menosDosMesMachoPor: number;
  @Column({ name: "por_propio_hembra_por", nullable: true })
  propioHembraPor: number;
  @Column({ name: "por_propio_macho_por", nullable: true })
  propioMachoPor: number;
  @Column({ name: "por_reproductor_hembra_por", nullable: true })
  reproductorHembraPor: number;
  @Column({ name: "por_reproductor_macho_por", nullable: true })
  reproductorMachoPor: number;
  @Column({ name: "por_total_hembra_por", nullable: true })
  totalHembraPor: number;
  @Column({ name: "por_total_macho_por", nullable: true })
  totalMachoPor: number;
  //Relaciones a
  @Column({ name: "bol_id", nullable: true })
  bolId: number;
  //Auditoria
  @Column({ name: "por_reg_usu", nullable: false })
  regUsuario: number;
  @Column({ name: "por_act_fecha", type: 'timestamp', nullable: true })
  actfecha: Date = new Date();;
  @Column({ name: "por_act_usu", nullable: true })
  actUsuario: number;
  @Column({ name: "por_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  regFecha: Date = new Date();
  @Column({ name: "por_estado", nullable: true })
  estado: number;
  @Column({ name: "por_eliminado", nullable: true })
  eliminado: boolean;
} 