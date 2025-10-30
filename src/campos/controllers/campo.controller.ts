import { Controller, Get, HttpException, HttpStatus, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CampoEntity } from '../../campos/entities/campo.entity';
import { CampoService } from '../../campos/service/campo.service';

@ApiTags('Campo')
@Controller('campos')
export class CampoController {
    constructor(
        private readonly campoService: CampoService,
    ) { }

    @Get('rango/:rango')
    @ApiOperation({
        summary: 'Busca campos por rango de código jerárquico',
        description: 'Retorna campos que caen dentro de un rango de código jerárquico. Formato del parámetro: codigoInicial:codigoFinal (e.g., 4.3.2:4.3.5.99)',
    })
    async getCamposPorRango(@Param('rango') rango: string): Promise<{ solicitud: string; conteo: number; campos: CampoEntity[] }> {
        try {

            if (!rango.includes(':') || rango.split(':').length !== 2) {
                throw new HttpException('Formato de rango inválido. Debe ser: codigoInicial:codigoFinal', HttpStatus.BAD_REQUEST);
            }

            const resultados = await this.campoService.findByCodigoRange(rango);

            return {
                solicitud: rango,
                conteo: resultados.length,
                campos: resultados
            };
        } catch (error) {

            throw new HttpException(
                error.message || 'Error al ejecutar la consulta de rango en la base de datos.',
                HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }


}