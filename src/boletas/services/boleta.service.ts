import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Parametros } from "utils/parametros";
import { BoletaDto } from "../dto/boleta.dto";
import { BoletaEntity } from "../entities/boleta.entity";
import { GenerarCodigoUtil } from "boletas/utils/generar.codigo.utils";

/**
 * Servicios Boleta
 */
@Injectable()
export class BoletaService {
    tableName: string;
    constructor(
        @InjectRepository(BoletaEntity)
        private repository: Repository<BoletaEntity>
    ) {
        this.tableName = "boletas"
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
     * Buscar entidad boleta por campo codigoUPA,estado de boleta y eliminado logico
     * @param codigoUPA 
     * @param eliminado Estado manejado por MAG para eliminado forzado. Defecto false
     * @param estado Estado boleta Activo(11), Inactivo(12). Defecto 11
     * @returns 
     */
    async findEntityByCodUpaAndStates(codigoUPA: string, eliminado: boolean = false, estado: number) {
        try {
            // return await this.repository.findOne({ where: { codigoUPA, eliminado, estado } }) || {}
        } catch (error) {
            throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    /**
    * Registra en la tabla la entidad
    * @param data
    * @returns 
    */
    async createRegisterEntity(data: BoletaDto) {
        if (!data || Object.keys(data).length === 0) {
            throw new HttpException(Parametros.OBJ_IS_NULL, HttpStatus.BAD_REQUEST);
        }
        try {
            const registro = this.repository.create({
                ...data,
                /*id: data.id === 0 ? null : data.id,*/
                codigoUPA: GenerarCodigoUtil.generarCodigoUPA(data)
            });

            return await this.repository.save(registro);
        } catch (error) {
            throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}