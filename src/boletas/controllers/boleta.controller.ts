import { Body, Controller, Post, UseFilters, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { BoletaDto } from '../dto/boleta.dto';
import { BoletaService } from 'boletas/services/boleta.service';

@ApiTags('Micro Boleta')
@Controller('boletas')
export class BoletaController {
  constructor(private readonly service: BoletaService) {}

  @ApiOperation({
    summary: 'Registra entidad boleta',
    description: 'Guarda la entidad dentro de la base de datos',
  })
  @Post('create')
  async createRegisterEntity(@Body() body: BoletaDto) {
    return await this.service.createRegisterEntity(body);
  }
}