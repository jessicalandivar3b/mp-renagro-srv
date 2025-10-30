import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ConsultaDto } from '../dto/consulta.dto';
import { Valor } from '../entities/valor.entity';
import { ConsultaService } from '../services/consulta.service';

@ApiTags('consulta')
@Controller('consulta')
export class ConsultaController {
    constructor(private readonly consultaService: ConsultaService) { }

    @Get()
    @ApiOperation({ summary: 'Obtener datos combinados de valor, indicador y lugar' })
    @ApiResponse({
        status: HttpStatus.OK,
        description: 'Datos de la consulta obtenidos exitosamente',
        type: [ConsultaDto],
    })
    async getConsultaDatos(): Promise<ConsultaDto[]> {
        return this.consultaService.obtenerDatosConsultaNativo();
    }

    @Get('valor')
    @ApiOperation({ summary: 'Obtener datos de valor y sus relaciones (Indicador, Lugar)' })
    @ApiOkResponse({
        description: 'Datos obtenidos exitosamente.',
        type: [Valor],
    })
    async getValoresConRelaciones(): Promise<Valor[]> {
        return this.consultaService.obtenerValoresConRelaciones();
    }
}