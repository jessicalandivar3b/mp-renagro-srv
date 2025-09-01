import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

/**
 * Entidad para el log de auditoria de las peticiones API
 */
@Entity({ name: "auditorias" })
export class AuditoriaEntity extends BaseEntity {
  @PrimaryGeneratedColumn('increment', { name: "aud_id" })
  id: number;
  @Column({ name: "aud_reg_usuario", nullable: false })
  regUsuario: number;
  @Column({ name: "aud_operacion" })
  operacion: string;
  @Column({ name: "aud_servicio" })
  servicio: string;
  @Column({ name: "aud_reg_fecha", type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  regFecha: Date = new Date();
  @Column({ name: "aud_detalle", type: "jsonb" })
  detalleReq: Record<string, any>;
  @Column({ name: "aud_status_code" })
  statusCode: string;
  @Column({ name: "aud_status_det", type: "jsonb" })
  detalleResp: Record<string, any>;
}