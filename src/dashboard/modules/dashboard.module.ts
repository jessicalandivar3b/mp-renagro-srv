import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AvanceController } from '../../dashboard/controllers/avance.controller';
import { ConsultaController } from '../../dashboard/controllers/consulta.controller';
import { IndicadorController } from '../../dashboard/controllers/indicador.controller';
import { LugarController } from '../../dashboard/controllers/lugar.controller';
import { MetaController } from '../../dashboard/controllers/meta.controller';
import { ValorController } from '../../dashboard/controllers/valor.controller';
import { Avance } from '../../dashboard/entities/avance.entity';
import { Indicador } from '../../dashboard/entities/indicador.entity';
import { Lugar } from '../../dashboard/entities/lugar.entity';
import { Meta } from '../../dashboard/entities/meta.entity';
import { Valor } from '../../dashboard/entities/valor.entity';
import { AvanceService } from '../../dashboard/services/avance.service';
import { ConsultaService } from '../../dashboard/services/consulta.service';
import { IndicadorService } from '../../dashboard/services/indicador.service';
import { LugarService } from '../../dashboard/services/lugar.service';
import { MetaService } from '../../dashboard/services/meta.service';
import { ValorService } from '../../dashboard/services/valor.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Lugar,
            Indicador,
            Valor,
            Meta,
            Avance],
            'dashboardConnection'),
    ],
    controllers: [
        ConsultaController,
        LugarController,
        IndicadorController,
        ValorController,
        MetaController,
        AvanceController],
    providers: [
        ConsultaService,
        LugarService,
        IndicadorService,
        ValorService,
        MetaService,
        AvanceService],
})
export class DashboardModule { }