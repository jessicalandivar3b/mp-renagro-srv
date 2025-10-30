import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IndicadorDto } from '../../dashboard/dto/indicador.dto';
import { Indicador } from '../../dashboard/entities/indicador.entity';

@Injectable()
export class IndicadorService {
  constructor(
    @InjectRepository(Indicador, 'dashboardConnection')
    private readonly indicadorRepository: Repository<Indicador>,
  ) { }

  async create(createIndicadorDto: IndicadorDto): Promise<Indicador> {
    const indicador = this.indicadorRepository.create(createIndicadorDto);
    return this.indicadorRepository.save(indicador);
  }

  async findAll(): Promise<Indicador[]> {
    return this.indicadorRepository.find();
  }

  async findOne(id: string): Promise<Indicador> {
    const indicador = await this.indicadorRepository.findOne({ where: { indId: id } });
    if (!indicador) {
      throw new NotFoundException(`Indicador con ID ${id} no encontrado.`);
    }
    return indicador;
  }
}