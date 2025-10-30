import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "pecuarios_otros" })
export class PecuarioOtroEntity extends BaseEntity {

  @PrimaryGeneratedColumn('increment', { name: "peot_id" })
  id: number;
  @Column({ name: "peot_alpaca", nullable: true })
  alpaca: number;
  @Column({ name: "peot_avestruce", nullable: true })
  avestruce: number;
  @Column({ name: "peot_codornice", nullable: true })
  codornice: number;
  @Column({ name: "peot_colmena_abeja_melifera", nullable: true })
  colmenaAbejaMelifera: number;
  @Column({ name: "peot_colmena_abeja_melipona", nullable: true })
  colmenaAbejaMelipona: number;
  @Column({ name: "peot_conejo", nullable: true })
  conejo: number;
  @Column({ name: "peot_cuy", nullable: true })
  cuy: number;
  @Column({ name: "peot_ganado_asno", nullable: true })
  ganadoAsno: number;
  @Column({ name: "peot_ganado_caballar", nullable: true })
  ganadoCaballar: number;
  @Column({ name: "peot_ganado_caprino", nullable: true })
  ganadoCaprino: number;
  @Column({ name: "peot_ganado_mular", nullable: true })
  ganadoMular: number;
  @Column({ name: "peot_ganado_ovino", nullable: true })
  ganadoOvino: number;
  @Column({ name: "peot_llama", nullable: true })
  llama: number;
  @Column({ name: "peot_otra_especie", nullable: true })
  otraEspecie: number;
  @Column({ name: "peot_otra_especie_nombre", nullable: true })
  otraEspecieNombre: string;
  @Column({ name: "peot_pato", nullable: true })
  pato: number;
  @Column({ name: "peot_pavo", nullable: true })
  pavo: number;
  //Relaciones a
  @Column({ name: "bol_id", nullable: true })
  bolId: number;
  //Auditoria
  @Column({ name: "peot_reg_usu", nullable: false })
  regUsuario: number;
  @Column({ name: "peot_act_fecha", type: 'timestamp', nullable: true })
  actfecha: Date = new Date();;
  @Column({ name: "peot_act_usu", nullable: true })
  actUsuario: number;
  @Column({ name: "peot_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  regFecha: Date = new Date();
  @Column({ name: "peot_estado", nullable: true })
  estado: number;
  @Column({ name: "peot_eliminado", nullable: true })
  eliminado: boolean;
}