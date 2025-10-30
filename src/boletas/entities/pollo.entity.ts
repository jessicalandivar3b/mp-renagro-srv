import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "pollos" })
export class PolloEntity extends BaseEntity {

  @PrimaryGeneratedColumn('increment', { name: "pol_id" })
  id: number;
  @Column({ name: "pol_explotacion_pollo", nullable: true })
  explotacionPollo: number;
  @Column({ name: "pol_galpones_pollo", nullable: true })
  galponesPollo: number;
  @Column({ name: "pol_is_bronquitis_enfer", nullable: true })
  isBronquitisEnfer: boolean;
  @Column({ name: "pol_is_gumboro_enfer", nullable: true })
  isGumboroEnfer: boolean;
  @Column({ name: "pol_is_llaringotraqueitis_enf", nullable: true })
  isLlaringotraqueitisEnf: boolean;
  @Column({ name: "pol_is_mycoplasma_enfer", nullable: true })
  isMycoplasmaEnfer: boolean;
  @Column({ name: "pol_is_newcastle_enfer", nullable: true })
  isNewcastleEnfer: boolean;
  @Column({ name: "pol_is_ninguna_enfer", nullable: true })
  isNingunaEnfer: boolean;
  //@Column({ name: "pol_is_otras_enfer" , nullable: true }) 
  isOtrasEnfer: boolean;
  @Column({ name: "pol_otra_enfermedad", nullable: true })
  otraEnfer: string;
  @Column({ name: "pol_is_salmonella_enfer", nullable: true })
  isSalmonellaEnfer: boolean;
  @Column({ name: "pol_is_trt_enfer", nullable: true })
  isTrtEnfer: boolean;
  @Column({ name: "pol_num_aves_traspatio", nullable: true })
  numAvesTraspatio: number;
  @Column({ name: "pol_num_broiler", nullable: true })
  numBroiler: number;
  @Column({ name: "pol_num_ciclos_broiler", nullable: true })
  numCiclosBroiler: number;
  @Column({ name: "pol_num_ciclos_ponedora", nullable: true })
  numCiclosPonedora: number;
  @Column({ name: "pol_num_ciclos_repro_liviano", nullable: true })
  numCiclosReproLiviano: number;
  @Column({ name: "pol_num_ciclos_repro_pesado", nullable: true })
  numCiclosReproPesado: number;
  @Column({ name: "pol_num_ponedora", nullable: true })
  numPonedora: number;
  @Column({ name: "pol_num_repro_liviano", nullable: true })
  numReproLiviano: number;
  @Column({ name: "pol_num_repro_pesado", nullable: true })
  numReproPesado: number;
  @Column({ name: "pol_otra_razon_no_registro", nullable: true })
  otraRazonNoRegistro: string;
  @Column({ name: "pol_is_pollos_corresponde", nullable: true })
  isPolloCorresponde: boolean;
  @Column({ name: "pol_razon_no_registro", nullable: true })
  razonNoRegistro: string;
  //Relaciones a
  @Column({ name: "bol_id", nullable: true })
  bolId: number;
  //Auditoria
  @Column({ name: "pol_reg_usu", nullable: false })
  regUsuario: number;
  @Column({ name: "pol_act_fecha", type: 'timestamp', nullable: true })
  actfecha: Date = new Date();;
  @Column({ name: "pol_act_usu", nullable: true })
  actUsuario: number;
  @Column({ name: "pol_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  regFecha: Date = new Date();
  @Column({ name: "pol_estado", nullable: true })
  estado: number;
  @Column({ name: "pol_eliminado", nullable: true })
  eliminado: boolean;
}