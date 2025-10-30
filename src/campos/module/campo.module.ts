import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CampoController } from "../../campos/controllers/campo.controller";
import { CampoEntity } from "../../campos/entities/campo.entity";
import { CampoService } from "../../campos/service/campo.service";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            CampoEntity
        ]),
        ConfigModule
    ],
    controllers: [CampoController],
    providers: [
        CampoService
    ],

})
export class CampoModule { }