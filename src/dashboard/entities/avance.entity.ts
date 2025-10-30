import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Indicador } from './indicador.entity';

@Entity('avance')
export class Avance {
  @PrimaryGeneratedColumn({ name: 'ava_id' })
  avaId: number;

  @Column({ name: 'ava_fecha', type: 'date', default: () => 'CURRENT_DATE' })
  avaFecha: Date;

  @Column({ name: 'ind_id', nullable: false })
  indId: string;

  @ManyToOne(() => Indicador)
  @JoinColumn({ name: 'ind_id' })
  indicador: Indicador;

  @Column({ name: 'ava_parroquia', type: 'int', nullable: false })
  avaParroquia: number;

  @Column({ name: 'ava_valor', type: 'numeric', precision: 20, scale: 4, nullable: false })
  avaValor: number;
}