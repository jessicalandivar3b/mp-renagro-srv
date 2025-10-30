import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Parametros } from "../../utils/parametros";
import { BoletaEntity } from "../entities/boleta.entity";

/**
 * Servicios Boleta
 */
@Injectable()
export class BoletaService {
    tableName: string;
    constructor(
        @InjectRepository(BoletaEntity)
        private repository: Repository<BoletaEntity>,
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
    async createRegisterEntity(data: any) {
        if (!data || Object.keys(data).length === 0) {
            throw new HttpException(Parametros.OBJ_IS_NULL, HttpStatus.BAD_REQUEST);
        }
        try {
            if (data.id === 0) { data.id = null }
            const registro = this.repository.create({
                ...data,
                /*id: data.id === 0 ? null : data.id,*/
                // codigoUPA: GenerarCodigoUtil.generarCodigoUPA(data)
            });

            console.log(registro);
            return await this.repository.save(registro);
        } catch (error) {
            throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    /**
     * Retorna todos los registros de boletas que se encuentran activos.
     * @returns Promise<BoletaEntity[]>
     */
    async findActivos(): Promise<BoletaEntity[]> {
        try {
            return await this.repository.find({
                where: {
                    activo: true,
                },
            });
        } catch (error) {
            throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * @description Busca boletas filtrando por el código del encuestador.
     * Se usa Query Builder para asegurar que la comparación se haga como string,
     * ya que la columna en la DB suele ser VARCHAR/TEXT, incluso si el valor es numérico.
     * @param codigoEncuestador El código del encuestador (viene como number desde el frontend).
     * @returns Promise<BoletaEntity[]>
     */
    async findByCodigoEncuestador(codigoEncuestador: number): Promise<BoletaEntity[]> {
        try {
            // Convertimos el número a string y lo usamos en la consulta parametrizada
            const codigoString = String(codigoEncuestador);

            return await this.repository.createQueryBuilder('boleta')
                // Aseguramos que el filtro se haga en base a la propiedad de la Entity
                // (TypeORM mapea 'codigoEncuestador' a 'bol_codigo_encuestador')
                .where('boleta.codigoEncuestador = :codigo', { codigo: codigoString })
                .getMany();

        } catch (error) {
            console.error('Error en findByCodigoEncuestador:', error);
            throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
