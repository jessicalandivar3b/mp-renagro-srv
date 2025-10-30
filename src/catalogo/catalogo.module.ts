import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { AuditoriaService } from '../auditoria/service/auditoria.service';
import { HttpServiceApi } from '../utils/http.service';
import { CatalogoController } from './controllers/catalogo.controller';
import { CatalogoService } from './services/catalogo.service';

@Module({
  imports: [
    HttpModule.register({
      timeout: 10000,
      maxRedirects: 5,
    }),
  ],
  providers: [CatalogoService, HttpServiceApi, AuditoriaService],
  controllers: [CatalogoController],
})
export class CatalogoModule { }
