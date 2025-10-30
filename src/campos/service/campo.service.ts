
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class CampoService {
    constructor(
        public readonly dataSource: DataSource,
    ) { }

    /**
     * Busca campos cuyo código esté dentro de un rango específico.
     * * USAMOS ALIASES (AS result_*) PARA EVITAR EL CONFLICTO DE MAPEO CON EL CAMPO "estado"
     * QUE OTRA ENTIDAD ESTÁ CAUSANDO AL RESULTADO.
     * * @param rangoString El string del rango (ej: '4.3.2:4.3.5.99').
     * @returns Un array de objetos genéricos (any[]) que cumplen con el rango.
     */
    async findByCodigoRange(rangoString: string): Promise<any[]> { // Retorna any[]
        const [startCode, endCode] = rangoString.split(':');

        if (!startCode || !endCode) {
            throw new Error('Formato de rango inválido. Use "codigoInicial:codigoFinal".');
        }

        const query = `
            SELECT 
                id AS result_id, 
                grupo_cod AS result_grupo_cod, 
                campo AS result_campo, 
                codigo AS result_codigo 
            FROM sc_renagro_mag.campo 
            WHERE 
                string_to_array(codigo, '.')::int[] >= string_to_array($1, '.')::int[] 
                AND string_to_array(codigo, '.')::int[] <= string_to_array($2, '.')::int[] 
            ORDER BY string_to_array(codigo, '.')::int[]
        `;
        const respuesta = await this.dataSource.query(query, [startCode, endCode]);
        return respuesta;
    }
}
