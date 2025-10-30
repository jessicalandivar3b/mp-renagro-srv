import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity({ name: "bovinos" })
export class BovinoEntity extends BaseEntity {
  @PrimaryGeneratedColumn('increment', { name: "bov_id" })
  id: number;
  @Column({ name: "bov_capacidad_total_explo", nullable: true })
  capacidadTotalExplo: number;
  @Column({ name: "bov_doble_prop_ajeno", nullable: true })
  doblePropAjeno: number;
  @Column({ name: "bov_doble_prop_propio", nullable: true })
  doblePropPropio: number;
  @Column({ name: "bov_galpones_numero", nullable: true })
  galponesNumero: number;
  @Column({ name: "bov_is_ninguna_vacuna", nullable: true })
  isNingunaVacuna: boolean;
  @Column({ name: "bov_is_no_sabe_vacuna", nullable: true })
  isNoSabeVacuna: boolean;
  @Column({ name: "bov_ordeniadora", nullable: true })
  ordeniadora: string;
  @Column({ name: "bov_tanque_enfriamiento", nullable: true })
  tanqueEnfriamiento: string;
  @Column({ name: "bov_is_vaca_ordeniada_ayer", nullable: true })
  isVacaOrdeniadaAyer: boolean;
  @Column({ name: "bov_is_vacuna_brucelosi", nullable: true })
  isVacunaBrucelosi: boolean;
  @Column({ name: "bov_is_vacuna_carbunco", nullable: true })
  isVacunaCarbunco: boolean;
  @Column({ name: "bov_is_vacuna_fiebre_aftosa", nullable: true })
  isVacunaFiebreAftosa: boolean;
  @Column({ name: "bov_is_vacuna_ibr", nullable: true })
  isVacunaIbr: boolean;
  @Column({ name: "bov_is_vacuna_papilomatosis", nullable: true })
  isVacunaPapilomatosis: boolean;
  @Column({ name: "bov_litros_leche_obtenido", nullable: true })
  litrosLecheObtenido: number;
  @Column({ name: "bov_no_sabe_prop", nullable: true })
  noSabeProp: number;
  @Column({ name: "bov_otra_vacuna", nullable: true })
  otraVacuna: string;
  @Column({ name: "bov_prin_forma_reproduccion", nullable: true })
  prinFormaReproduccion: string;
  @Column({ name: "bov_prin_produ_ganado", nullable: true })
  prinProduGanado: string;
  @Column({ name: "bov_prop_para_carne_ajeno", nullable: true })
  propParaCarneAjeno: number;
  @Column({ name: "bov_prop_para_carne_propio", nullable: true })
  propParaCarnePropio: number;
  @Column({ name: "bov_prop_para_leche_ajeno", nullable: true })
  propParaLecheAjeno: number;
  @Column({ name: "bov_prop_para_leche_propio", nullable: true })
  propParaLechePropio: number;
  @Column({ name: "bov_subtotal_propio", nullable: true })
  subtotalPropio: number;
  @Column({ name: "bov_subtotal_ajeno", nullable: true })
  subtotalAjeno: number;
  @Column({ name: "bov_subtotal_hembra", nullable: true })
  subtotalHembra: number;
  @Column({ name: "bov_subtotal_macho", nullable: true })
  subtotalMacho: number;
  @Column({ name: "bov_ternera", nullable: true })
  ternera: number;
  @Column({ name: "bov_ternero", nullable: true })
  ternero: number;
  @Column({ name: "bov_torete", nullable: true })
  torete: number;
  @Column({ name: "bov_toro", nullable: true })
  toro: number;
  @Column({ name: "bov_total_ganado", nullable: true })
  totalGanado: number;
  @Column({ name: "bov_total_ganado_prop", nullable: true })
  totalGanadoProp: number;
  @Column({ name: "bov_vacas_en_produ", nullable: true })
  vacasEnProdu: number;
  @Column({ name: "bov_vacas_seca", nullable: true })
  vacasSeca: number;
  @Column({ name: "bov_vacona", nullable: true })
  vacona: number;
  //Relaciones a
  @Column({ name: "bol_id", nullable: true })
  bolId: number;
  //Auditoria
  @Column({ name: "bov_reg_usu", nullable: false })
  regUsuario: number;
  @Column({ name: "bov_act_fecha", type: 'timestamp', nullable: true })
  actfecha: Date = new Date();;
  @Column({ name: "bov_act_usu", nullable: true })
  actUsuario: number;
  @Column({ name: "bov_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  regFecha: Date = new Date();
  @Column({ name: "bov_estado", nullable: true })
  estado: number;
  @Column({ name: "bov_eliminado", nullable: true })
  eliminado: boolean;
}