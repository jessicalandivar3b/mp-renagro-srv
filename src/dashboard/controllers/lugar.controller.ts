import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { LugarDto } from '../../dashboard/dto/lugar.dto';
import { LugarService } from '../../dashboard/services/lugar.service';

@Controller('lugares')
export class LugarController {
  constructor(private readonly lugarService: LugarService) { }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createLugarDto: LugarDto) {
    return this.lugarService.create(createLugarDto);
  }

  @Get()
  findAll() {
    return this.lugarService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.lugarService.findOne(id);
  }
}