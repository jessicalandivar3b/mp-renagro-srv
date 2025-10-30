import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ValorDto } from '../../dashboard/dto/valor.dto';
import { ValorService } from '../../dashboard/services/valor.service';

@Controller('valores')
export class ValorController {
    constructor(private readonly valorService: ValorService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createValorDto: ValorDto) {
        return this.valorService.create(createValorDto);
    }

    @Get()
    findAll() {
        return this.valorService.findAll();
    }

    @Get('fechas') // Esta ruta ahora se procesará primero
    findUniqueDates() {
        return this.valorService.findUniqueDates();
    }

    @Get('by-date/:date') // Y esta también
    findByDate(@Param('date') date: string) {
        return this.valorService.findByDate(date);
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.valorService.findOne(+id);
    }
}