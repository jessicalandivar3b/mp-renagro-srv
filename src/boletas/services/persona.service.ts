import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Parametros } from "../../utils/parametros";
import { PersonaEntity } from "../entities/persona.entity";

@Injectable()
export class PersonaService {
    tableName: string;
    constructor(
        @InjectRepository(PersonaEntity)
        private repository: Repository<PersonaEntity>
    ) {
        this.tableName = "personas"
    }
    /**
     * Registra entidad en base
     * @param body 
     * @returns 
     */
    async createRegisterEntity(body: any) {
        if (!body || Object.keys(body).length === 0) {
            throw new HttpException(Parametros.OBJ_IS_NULL, HttpStatus.BAD_REQUEST);
        }
        try {
            if (body.id === 0) { body.id = null }
            const persona = this.repository.create(body);
            return await this.repository.save(persona);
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