
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Indicador } from './indicador.entity';
import { Lugar } from './lugar.entity';

@Entity('valor')
export class Valor {
  @PrimaryGeneratedColumn({ name: 'val_id' })
  valId: number;

  @Column({ name: 'val_fecha', type: 'date', default: () => 'CURRENT_DATE' })
  valFecha: Date;

  @Column({ name: 'ind_id', nullable: false })
  indId: string;

  @Column({ name: 'val_parroquia', type: 'int', nullable: false })
  valParroquia: number;

  @Column({ name: 'val_poligono', type: 'int', nullable: false })
  valPoligono: number;

  @Column({ name: 'val_categoria', nullable: true })
  valCategoria: string;

  @Column({ name: 'val_valor', type: 'numeric', precision: 20, scale: 4, nullable: false })
  valValor: number;

  @Column({ name: 'val_valor_uno', type: 'numeric', precision: 20, scale: 4, nullable: true })
  valValorUno: number;

  @Column({ name: 'val_valor_dos', type: 'numeric', precision: 20, scale: 4, nullable: true })
  valValorDos: number;

  @ManyToOne(() => Indicador, indicador => indicador.valores)
  @JoinColumn({ name: 'ind_id' })
  indicador: Indicador;

  @ManyToOne(() => Lugar, lugar => lugar.valores)
  @JoinColumn({ name: 'val_parroquia', referencedColumnName: 'parroquiaId' })
  lugar: Lugar;
}