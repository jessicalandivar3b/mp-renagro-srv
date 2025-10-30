import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LugarDto } from '../../dashboard/dto/lugar.dto';
import { Lugar } from '../../dashboard/entities/lugar.entity';

@Injectable()
export class LugarService {
  constructor(
    @InjectRepository(Lugar, 'dashboardConnection')
    private readonly lugarRepository: Repository<Lugar>,
  ) { }

  async create(createLugarDto: LugarDto): Promise<Lugar> {
    const lugar = this.lugarRepository.create(createLugarDto);
    return this.lugarRepository.save(lugar);
  }

  async findAll(): Promise<Lugar[]> {
    return this.lugarRepository.find({
      order: {
        parroquiaDpa: 'ASC',
      },
    });
  }
  async findOne(id: number): Promise<Lugar> {
    const lugar = await this.lugarRepository.findOne({ where: { parroquiaId: id } });
    if (!lugar) {
      throw new NotFoundException(`Lugar con ID ${id} no encontrado.`);
    }
    return lugar;
  }
}