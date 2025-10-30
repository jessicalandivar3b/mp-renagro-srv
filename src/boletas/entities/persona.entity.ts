import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity({ name: "personas" })
export class PersonaEntity extends BaseEntity {
  @PrimaryGeneratedColumn('increment', { name: 'per_id' })
  id: number;
  @Column({ name: "per_identificacion", nullable: true })
  identificacion: string;
  @Column({ name: "per_persona_natural", nullable: true })
  personaNatural: boolean;
  @Column({ name: "per_primer_apellido", nullable: true })
  primerApellido: string;
  @Column({ name: "per_primer_nombre", nullable: true })
  primerNombre: string;
  @Column({ name: "per_razon_social", nullable: true })
  razonSocial: string;
  @Column({ name: "per_segundo_apellido", nullable: true })
  segundoApellido: string;
  @Column({ name: "per_segundo_nombre", nullable: true })
  segundoNombre: string;
  @Column({ name: "per_tipo_identificacion", nullable: true })
  tipoIdentificacion: string;
  //Relaciones a
  @Column({ name: "bol_id", nullable: true })
  bolId: number;
  //Auditoria
  @Column({ name: "per_reg_usu", nullable: false })
  regUsuario: number;
  @Column({ name: "per_act_fecha", type: 'timestamp', nullable: true })
  actfecha: Date = new Date();;
  @Column({ name: "per_act_usu", nullable: true })
  actUsuario: number;
  @Column({ name: "per_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  regFecha: Date = new Date();
  @Column({ name: "per_estado", nullable: true })
  estado: number;
  @Column({ name: "per_eliminado", nullable: true })
  eliminado: boolean;
}