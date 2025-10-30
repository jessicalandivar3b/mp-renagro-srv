import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAvanceDto } from '../dto/avance.dto';
import { Avance } from '../entities/avance.entity';

@Injectable()
export class AvanceService {
  constructor(
    @InjectRepository(Avance, 'dashboardConnection')
    private readonly avanceRepository: Repository<Avance>,
  ) { }

  async create(createAvanceDto: CreateAvanceDto): Promise<Avance> {
    const avance = this.avanceRepository.create(createAvanceDto);
    return this.avanceRepository.save(avance);
  }

  async findAll(): Promise<Avance[]> {
    return this.avanceRepository.find();
  }

  async findOne(id: number): Promise<Avance> {
    const avance = await this.avanceRepository.findOne({ where: { avaId: id } });
    if (!avance) {
      throw new NotFoundException(`Avance with ID ${id} not found`);
    }
    return avance;
  }
  async findLatestByDate(date: string): Promise<Avance[]> {
    const latestRecords = await this.avanceRepository
      .createQueryBuilder('avance')
      .innerJoin(subQuery => {
        return subQuery
          .from(Avance, 'a')
          .select('a.ind_id', 'ind_id')
          .addSelect('MAX(a.ava_fecha)', 'latestDate')
          .where('a.ava_fecha <= :date', { date })
          .groupBy('a.ind_id');
      }, 'latestAvance', '"avance"."ind_id" = "latestAvance"."ind_id" AND "avance"."ava_fecha" = "latestAvance"."latestDate"')
      .orderBy('avance.avaFecha', 'DESC')
      .addOrderBy('avance.ind_id', 'ASC')
      .getMany();

    if (latestRecords.length === 0) {
      throw new NotFoundException(`No se encontraron avances para la fecha de corte: ${date}`);
    }

    return latestRecords;
  }
}
