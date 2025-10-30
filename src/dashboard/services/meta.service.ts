import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MetaDto } from '../../dashboard/dto/meta.dto';
import { Meta } from '../../dashboard/entities/meta.entity';

@Injectable()
export class MetaService {
  constructor(
    @InjectRepository(Meta, 'dashboardConnection')
    private readonly metaRepository: Repository<Meta>,
  ) { }

  async create(createMetaDto: MetaDto): Promise<Meta> {
    const meta = this.metaRepository.create(createMetaDto);
    return this.metaRepository.save(meta);
  }

  async findAll(): Promise<Meta[]> {
    return this.metaRepository.find();
  }

  async findOne(id: number): Promise<Meta> {
    const meta = await this.metaRepository.findOne({ where: { metId: id } });
    if (!meta) {
      throw new NotFoundException(`Meta con ID ${id} no encontrada.`);
    }
    return meta;
  }
  // En el microservicio, dentro de MetaService

  async findLatestByDate(date: string): Promise<Meta[]> {
    const latestRecords = await this.metaRepository
      .createQueryBuilder('meta')
      .innerJoin(subQuery => {
        return subQuery
          .from(Meta, 'm')
          .select('m.ind_id', 'indId')
          .addSelect('MAX(m.met_fecha)', 'latestDate')
          .where('m.met_fecha <= :date', { date })
          .groupBy('m.ind_id');
      }, 'latestMeta', '"meta"."ind_id" = "latestMeta"."indId" AND "meta"."met_fecha" = "latestMeta"."latestDate"')
      .orderBy('meta.metFecha', 'DESC')
      .addOrderBy('meta.indId', 'ASC')
      .getMany();

    if (latestRecords.length === 0) {
      throw new NotFoundException(`No se encontraron metas para la fecha de corte: ${date}`);
    }

    return latestRecords;
  }
}