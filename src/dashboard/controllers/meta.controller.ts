import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { MetaDto } from '../../dashboard/dto/meta.dto';
import { Meta } from '../../dashboard/entities/meta.entity';
import { MetaService } from '../../dashboard/services/meta.service';

@Controller('metas')
export class MetaController {
    constructor(private readonly metaService: MetaService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createMetaDto: MetaDto) {
        return this.metaService.create(createMetaDto);
    }

    @Get()
    findAll() {
        return this.metaService.findAll();
    }

    @Get('latest-by-date/:date')
    findLatestMetaByDate(@Param('date') date: string): Promise<Meta[]> { // Cambia el tipo de retorno a un arreglo
        return this.metaService.findLatestByDate(date);
    }

    @Get(':id')
    findOne(@Param('id') id: number) {
        return this.metaService.findOne(+id);
    }
}