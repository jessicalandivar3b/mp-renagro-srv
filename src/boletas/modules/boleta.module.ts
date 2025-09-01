import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { BoletaController } from "../controllers/boleta.controller";
import { BoletaEntity } from "../entities/boleta.entity";
import { BoletaService } from "boletas/services/boleta.service";

@Module({
    imports: [TypeOrmModule.forFeature([BoletaEntity]), ConfigModule],
    providers: [BoletaService],
    controllers: [BoletaController]
})
export class BoletaModule { }