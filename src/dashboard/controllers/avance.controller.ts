import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CreateAvanceDto } from '../../dashboard/dto/avance.dto';
import { Avance } from '../../dashboard/entities/avance.entity';
import { AvanceService } from '../../dashboard/services/avance.service';

@Controller('avance')
export class AvanceController {
  constructor(private readonly avanceService: AvanceService) { }

  @Post('create')
  create(@Body() createAvanceDto: CreateAvanceDto): Promise<Avance> {
    return this.avanceService.create(createAvanceDto);
  }

  @Get()
  findAll(): Promise<Avance[]> {
    return this.avanceService.findAll();
  }
  @Get('latest-by-date/:date')
  findLatestAvanceByDate(@Param('date') date: string): Promise<Avance[]> {
    return this.avanceService.findLatestByDate(date);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Avance> {
    return this.avanceService.findOne(id);
  }
}
