import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Parametros } from "../../utils/parametros";
import { MiembroHogarDto } from "../dto/miembro.hogar.dto";
import { MiembroHogarEntity } from "../entities/miembroHogar.entity";


@Injectable()
export class MiembroHogarService {
    tableName: string;
    constructor(
        @InjectRepository(MiembroHogarEntity)
        private repository: Repository<MiembroHogarEntity>
    ) {
        this.tableName = "miembros_hogar"
    }

    /**
    * Registra en la tabla la entidad
    * @param data
    * @returns 
    */
    async createRegisterEntity(data: MiembroHogarDto) {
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
    /**
     * Buscar lista de Miembro por boletaId
     * @param id 
     * @returns 
     */
    async findByBoletaId(id: number): Promise<MiembroHogarEntity[]> {
        try {
            return await this.repository.find({ where: { bolId: id } })
        } catch (error) {
            throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}