import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { IndicadorDto } from '../../dashboard/dto/indicador.dto';
import { IndicadorService } from '../../dashboard/services/indicador.service';

@Controller('indicadores')
export class IndicadorController {
    constructor(private readonly indicadorService: IndicadorService) { }

    @Post('create')
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createIndicadorDto: IndicadorDto) {
        return this.indicadorService.create(createIndicadorDto);
    }

    @Get()
    findAll() {
        return this.indicadorService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.indicadorService.findOne(id);
    }
}