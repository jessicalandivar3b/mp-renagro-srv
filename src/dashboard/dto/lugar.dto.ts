
import { IsInt, IsString } from 'class-validator';

export class LugarDto {
    @IsInt()
    parroquiaId: number;

    @IsString()
    provinciaNombre: string;

    @IsString()
    cantonNombre: string;

    @IsString()
    parroquiaNombre: string;

    @IsString()
    provinciaDpa: string;

    @IsString()
    cantonDpa: string;

    @IsString()
    parroquiaDpa: string;
}