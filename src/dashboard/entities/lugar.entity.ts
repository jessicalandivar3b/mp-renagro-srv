import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { Valor } from './valor.entity';

@Entity('lugar')
export class Lugar {
  @PrimaryColumn({ name: 'parroquia_id' })
  parroquiaId: number;

  @Column({ name: 'provincia_nombre', nullable: true })
  provinciaNombre: string;

  @Column({ name: 'canton_nombre', nullable: true })
  cantonNombre: string;

  @Column({ name: 'parroquia_nombre', nullable: false })
  parroquiaNombre: string;

  @Column({ name: 'provincia_dpa', type: 'varchar', length: 2, nullable: false })
  provinciaDpa: string;

  @Column({ name: 'canton_dpa', type: 'varchar', length: 4, nullable: false })
  cantonDpa: string;

  @Column({ name: 'parroquia_dpa', type: 'varchar', length: 6, nullable: false })
  parroquiaDpa: string;

  @OneToMany(() => Valor, valor => valor.lugar)
  valores: Valor[];
}
