import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { BovinoEntity } from "../../boletas/entities/bovino.entity";
import { CultivoEntity } from "../../boletas/entities/cultivo.entity";
import { MiembroHogarEntity } from "../../boletas/entities/miembroHogar.entity";
import { PersonaEntity } from "../../boletas/entities/persona.entity";
import { PolloEntity } from "../../boletas/entities/pollo.entity";
import { PorcinoEntity } from "../../boletas/entities/porcino.entity";
import { TerrenoEntity } from "../../boletas/entities/terreno.entity";
import { BoletaService } from "../../boletas/services/boleta.service";
import { BovinoService } from "../../boletas/services/bovino.service";
import { ForestalService } from "../../boletas/services/forestal.service";
import { MiembroHogarService } from "../../boletas/services/miembroHogar.service";
import { PecuarioOtroService } from "../../boletas/services/pecuarioOtro.service";
import { PersonaService } from "../../boletas/services/persona.service";
import { PolloService } from "../../boletas/services/pollo.service";
import { PorcinoService } from "../../boletas/services/porcino.service";
import { TerrenoService } from "../../boletas/services/terreno.service";
import { BoletaController } from "../controllers/boleta.controller";
import { BoletaEntity } from "../entities/boleta.entity";
import { ForestalEntity } from '../entities/forestal.entity';
import { PecuarioOtroEntity } from '../entities/pecuarioOtro.entity';
import { CultivoService } from '../services/cultivo.service';

@Module({
    imports: [TypeOrmModule.forFeature([
        BoletaEntity,
        CultivoEntity,
        MiembroHogarEntity,
        PersonaEntity,
        ForestalEntity,
        BovinoEntity,
        PecuarioOtroEntity,
        PolloEntity,
        PorcinoEntity,
        TerrenoEntity
    ]),
        ConfigModule],
    providers: [
        BoletaService,
        CultivoService,
        MiembroHogarService,
        PersonaService,
        BovinoService,
        ForestalService,
        PecuarioOtroService,
        PolloService,
        PorcinoService,
        TerrenoService
    ],
    controllers: [BoletaController]
})
export class BoletaModule { }