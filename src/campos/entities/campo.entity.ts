import { BaseEntity, Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'campo' })
export class CampoEntity extends BaseEntity {

    @PrimaryColumn({ type: 'text' })
    id: string;

    @Column({ name: 'grupo_cod', type: 'varchar', length: 100, nullable: true })
    grupoCod: string | null;

    @Column({ name: 'campo', type: 'varchar', length: 400, nullable: true })
    campo: string | null;

    @Column({ name: 'codigo', type: 'varchar', length: 100, nullable: true })
    codigo: string | null;

}