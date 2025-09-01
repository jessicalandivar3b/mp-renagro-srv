import {
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Req,
  Res,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request, Response } from 'express';
import { AuditoriaInterface } from 'auditoria/interface/auditoria.interface';
import { HttpExceptionFilter } from 'providers/http-exception.filter';
import { CatalogoService } from '../services/catalogo.service';
import { ListaItem } from '../utils/ListaItem';

@ApiTags('Api Catalogos')
@Controller('api-renagro/catalogo')
@UseFilters(HttpExceptionFilter)
export class CatalogoController {
  constructor(
    private microCatalogoService: CatalogoService,
  ) {}
  /*@ApiOperation({
    summary: 'Obtener todos los catalogos',
    description:
      'Listar todos los valores de los catalogos en un solo resultado',
  })
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @Get('/findAll')
  async findAll(@Res() res: Response, @Req() request: Request) {
    try {
      const items: ListaItem[] = await this.microCatalogoService.findAll(
        request.headers.authorization,
      );
      const auditoria = (await this.serviceAuditoria.create(
        request,
        'READ',
        {},
        items.slice(0, 100),
        HttpStatus.OK.toString(),
      )) as AuditoriaInterface;
      if (auditoria != null) {
        throw new HttpException(
          auditoria.mensaje,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      res.status(HttpStatus.OK).json(items);
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }*/
}
