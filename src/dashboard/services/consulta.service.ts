import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Valor } from '../../dashboard/entities/valor.entity';
import { ConsultaDto } from '../dto/consulta.dto';

@Injectable()
export class ConsultaService {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(Valor, 'dashboardConnection')
    private readonly valorRepository: Repository<Valor>,
  ) { }

  async obtenerDatosConsultaNativo(): Promise<ConsultaDto[]> {
    const sqlQuery = `
      SELECT
        v.val_parroquia AS "valParroquia",
        v.ind_id AS "indId",
        v.val_valor AS "valValor",
        v.val_valor_uno AS "valValorUno",
        v.val_valor_dos AS "valValorDos",
        v.val_categoria AS "valCategoria",
        i.ind_nombre AS "indNombre",
        i.ind_tipo AS "indTipo",
        i.ind_origen AS "indOrigen",
        l.provincia_dpa AS "provinciaDpa",
        l.provincia_nombre AS "provinciaNombre",
        l.canton_dpa AS "cantonDpa",
        l.canton_nombre AS "cantonNombre",
        l.parroquia_dpa AS "parroquiaDpa",
        l.parroquia_nombre AS "parroquiaNombre"
      FROM dashboard.valor v
      INNER JOIN dashboard.indicador i ON v.ind_id = i.ind_id
      INNER JOIN dashboard.lugar l ON v.val_parroquia = l.parroquia_id;
    `;
    const resultados = await this.dataSource.query(sqlQuery);
    return resultados;
  }
  async obtenerValoresConRelaciones(): Promise<Valor[]> {
    return this.valorRepository.find({
      relations: ['indicador', 'lugar'],
    });
  }
}