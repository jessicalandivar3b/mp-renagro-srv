
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Indicador } from './indicador.entity';

@Entity('meta')
export class Meta {
  @PrimaryGeneratedColumn({ name: 'met_id' })
  metId: number;

  @Column({ name: 'met_fecha', type: 'date', default: () => 'CURRENT_DATE' })
  metFecha: Date;

  @Column({ name: 'ind_id', nullable: false })
  indId: string;

  @Column({ name: 'met_parroquia', type: 'int', nullable: false })
  metParroquia: number;

  @Column({ name: 'met_valor', type: 'numeric', precision: 20, scale: 4, nullable: false })
  metValor: number;

  @ManyToOne(() => Indicador, indicador => indicador.metas)
  @JoinColumn({ name: 'ind_id' })
  indicador: Indicador;
}