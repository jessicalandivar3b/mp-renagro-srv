import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "forestales" })
export class ForestalEntity extends BaseEntity {

  @PrimaryGeneratedColumn('increment', { name: "for_id" })
  id: number;
  @Column({ name: "for_edad_especie", nullable: true })
  edadEspecie: number;
  @Column({ name: "for_nombre_especie", nullable: true })
  nombreEspecie: string;
  @Column({ name: "for_otro_nombre_especie", nullable: true })
  otroNombreEspecieForestal: string;
  @Column({ name: "for_principal_destino_uso", nullable: true })
  principalDestinoUso: string;
  @Column({ name: "for_superficie_plantada", type: "float8", nullable: true })
  superficiePlantada: number;
  @Column({ name: "for_superficie_plantada_unidad", nullable: true })
  superficiePlantadaUnidad: string;
  //Relaciones a
  @Column({ name: "ter_id", nullable: true })
  terId: number;
  //Auditoria
  @Column({ name: "for_reg_usu", nullable: false })
  regUsuario: number;
  @Column({ name: "for_act_fecha", type: 'timestamp', nullable: true })
  actfecha: Date = new Date();;
  @Column({ name: "for_act_usu", nullable: true })
  actUsuario: number;
  @Column({ name: "for_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  regFecha: Date = new Date();
  @Column({ name: "for_estado", nullable: true })
  estado: number;
  @Column({ name: "for_eliminado", nullable: true })
  eliminado: boolean;
}




