import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ValorDto } from '../../dashboard/dto/valor.dto';
import { Valor } from '../../dashboard/entities/valor.entity';

@Injectable()
export class ValorService {
  constructor(
    @InjectRepository(Valor, 'dashboardConnection')
    private readonly valorRepository: Repository<Valor>,
  ) { }

  async create(createValorDto: ValorDto): Promise<Valor> {
    const valor = this.valorRepository.create(createValorDto);
    return this.valorRepository.save(valor);
  }

  async findAll(): Promise<Valor[]> {
    return this.valorRepository.find();
  }

  async findOne(id: number): Promise<Valor> {
    const valor = await this.valorRepository.findOne({ where: { valId: id } });
    if (!valor) {
      throw new NotFoundException(`Valor con ID ${id} no encontrado.`);
    }
    return valor;
  }
  // Nuevo método para obtener fechas únicas
  async findUniqueDates(): Promise<string[]> {
    const dates = await this.valorRepository
      .createQueryBuilder('valor')
      .select('DISTINCT valor.valFecha', 'valFecha')
      .orderBy('"valFecha"', 'DESC')
      .getRawMany();

    return dates.map((date) => date.valFecha);
  }

  async findByDate(date: string): Promise<Valor[]> {
    const valores = await this.valorRepository
      .createQueryBuilder('valor')
      .where('valor.valFecha = :date', { date })
      .getMany();

    if (valores.length === 0) {
      throw new NotFoundException(`No se encontraron valores para la fecha ${date}.`);
    }

    return valores;
  }
}