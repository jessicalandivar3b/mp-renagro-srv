import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Parametros } from "../../utils/parametros";
import { PecuarioPorcinoDto } from "../dto/pecuarioPorcino.dto";
import { PorcinoEntity } from "../entities/porcino.entity";

@Injectable()
export class PorcinoService {
    tableName: string;
    constructor(
        @InjectRepository(PorcinoEntity)
        private repository: Repository<PorcinoEntity>
    ) {
        this.tableName = "porcinos"
    }

    /**
     * Registra en la tabla la entidad
     * @param data
     * @returns 
     */
    async createRegisterEntity(data: PecuarioPorcinoDto) {
        if (!data || Object.keys(data).length === 0) {
            throw new HttpException(Parametros.OBJ_IS_NULL, HttpStatus.BAD_REQUEST);
        }
        try {
            if (data.id === 0) { data.id = null }
            const registro = this.repository.create(data);
            return await this.repository.save(registro);
        } catch (error) {
            throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Buscar entidad por ID
     * @param id Identificador de la entidad
     * @returns Entity
     */
    async findEntityById(id: number) {
        try {
            return await this.repository.findOne({ where: { id: id } }) || {}
        } catch (error) {
            throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}