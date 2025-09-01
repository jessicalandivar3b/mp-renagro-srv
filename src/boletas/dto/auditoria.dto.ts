import { ApiProperty } from "@nestjs/swagger";

export class AuditoriaDto {
    id: number;
    regUsuario: number;
    operacion: string;
    servicio: string;
    regFecha: Date = new Date();
    detalleReq: Record<string, any>;
    statusCode: string;
    detalleResp: Record<string, any>;
}