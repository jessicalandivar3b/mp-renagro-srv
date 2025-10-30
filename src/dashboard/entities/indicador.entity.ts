import { Entity, Column, OneToMany, PrimaryColumn } from 'typeorm';
import { Valor } from './valor.entity';
import { Meta } from './meta.entity';

@Entity('indicador')
export class Indicador {
  @PrimaryColumn({ name: 'ind_id' })
  indId: string;

  @Column({ name: 'ind_nombre', nullable: false })
  indNombre: string;

  @Column({ name: 'ind_unidad', nullable: false })
  indUnidad: string;
  ø
  @Column({ name: 'ind_tipo', nullable: false })
  indTipo: string;

  @Column({ name: 'ind_optimo', nullable: true })
  indOptimo: string;

  @Column({ name: 'ind_atencion', nullable: true })
  indAtencion: string;

  @Column({ name: 'ind_cuidado', nullable: true })
  indCuidado: string;

  @Column({ name: 'ind_nombre_original', nullable: false })
  indNombreOriginal: string;

  @Column({ name: 'ind_orden', type: 'int', nullable: false })
  indOrden: number;

  @Column({ name: 'ind_ubicacion', nullable: true })
  indUbicacion: string;

  @Column({ name: 'ind_origen', nullable: true })
  indOrigen: string;

  @Column({ name: 'ind_campo', nullable: true })
  indCampo: string;

  @OneToMany(() => Valor, valor => valor.indicador)
  valores: Valor[];

  @OneToMany(() => Meta, meta => meta.indicador)
  metas: Meta[];
}
