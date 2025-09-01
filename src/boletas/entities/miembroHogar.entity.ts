import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "miembros_hogar" })
export class MiembroHogarEntity extends BaseEntity {
  @PrimaryGeneratedColumn('increment', { name: "miho_id" })
  id: number;
  @Column({ name: "miho_anio_mas_alto_aprob", nullable: true })
  anioMasAltoAprobado: number;
  @Column({ name: "miho_autoidentificacion", nullable: true })
  autoidentificacion: string;
  @Column({ name: "miho_tipo_identificacion", nullable: true })
  tipoIdentificacion: string;
  @Column({ name: "miho_identificacion", nullable: true })
  identificacion: string;
  @Column({ name: "miho_edad", nullable: true })
  edad: number;
  @Column({ name: "miho_genero", nullable: true })
  genero: string;
  @Column({ name: "miho_hogar_numero", nullable: true })
  hogarNumero: number;
  @Column({ name: "miho_horas_otras_resp", nullable: true })
  horasOtrasResp: number;
  @Column({ name: "miho_is_fue_remunerado", nullable: true })
  isFueRemunerado: boolean;
  @Column({ name: "miho_manejo_terrenos", nullable: true })
  manejoTerrenos: string;
  @Column({ name: "miho_nivel_instruccion", nullable: true })
  nivelInstruccion: string;
  @Column({ name: "miho_numero_horas_semanales", nullable: true })
  numeroHorasSemanales: number;
  @Column({ name: "miho_primer_apellido", nullable: true })
  primerApellido: string;
  @Column({ name: "miho_primer_nombre", nullable: true })
  primerNombre: string;
  @Column({ name: "miho_relacion_persona_prod", nullable: true })
  relacionPersonaProd: string;
  //Relaciones a
  @Column({ name: "bol_id", nullable: true })
  bolId: number;
  //Auditoria
  @Column({ name: "miho_reg_usu", nullable: false })
  regUsuario: number;
  @Column({ name: "miho_act_fecha", type: 'timestamp', nullable: true })
  actfecha: Date = new Date();;
  @Column({ name: "miho_act_usu", nullable: true })
  actUsuario: number;
  @Column({ name: "miho_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  regFecha: Date = new Date();
  @Column({ name: "miho_estado", nullable: true })
  estado: number;
  @Column({ name: "miho_eliminado", nullable: true })
  eliminado: boolean;
}