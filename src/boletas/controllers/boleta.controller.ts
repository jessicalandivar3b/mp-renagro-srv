import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { BoletaEntity } from '../../boletas/entities/boleta.entity';
import { BoletaService } from '../../boletas/services/boleta.service';
import { BovinoService } from '../../boletas/services/bovino.service';
import { CultivoService } from '../../boletas/services/cultivo.service';
import { ForestalService } from '../../boletas/services/forestal.service';
import { MiembroHogarService } from '../../boletas/services/miembroHogar.service';
import { PecuarioOtroService } from '../../boletas/services/pecuarioOtro.service';
import { PersonaService } from '../../boletas/services/persona.service';
import { PolloService } from '../../boletas/services/pollo.service';
import { TerrenoService } from '../../boletas/services/terreno.service';
import { BoletaDto } from '../dto/boleta.dto';
import { PorcinoService } from '../services/porcino.service';

@ApiTags('Micro Boleta')
@Controller('boletas')
export class BoletaController {
  constructor(
    private readonly boletaService: BoletaService,
    private readonly personaService: PersonaService,
    private readonly cultivoService: CultivoService,
    private readonly bovinoService: BovinoService,
    private readonly polloService: PolloService,
    private readonly porcinoService: PorcinoService,
    private readonly pecuarioOtroService: PecuarioOtroService,
    private readonly forestalService: ForestalService,
    private readonly terrenoService: TerrenoService,
    private readonly miembroHogarService: MiembroHogarService,

  ) { }

  @ApiOperation({
    summary: 'Registra entidad boleta',
    description: 'Guarda la entidad dentro de la base de datos',
  })
  @Post('create')
  async createRegisterEntity(@Body() body: BoletaDto) {
    // console.log(body);
    const { miembroHogar, personaInformante, terrenos, personaProductora, bovino, porcino, pollo, pecuarioOtro, ...jsonResultante } = body;
    console.log(jsonResultante);
    console.log(miembroHogar);
    console.log(personaInformante);
    console.log(terrenos);
    console.log(personaProductora);
    console.log(bovino);
    console.log(porcino);
    console.log(pollo);
    console.log(pecuarioOtro);

    const personaProductoraRegistro = {
      ...personaProductora,
      regUsuario: 0,
    };
    const personaProductoraDB = await this.personaService.createRegisterEntity(personaProductoraRegistro);

    const boletaRegistro = {
      ...jsonResultante,
      regUsuario: 0,
      personaInfoId: personaProductoraDB['id'],
    };
    const boletaDB = await this.boletaService.createRegisterEntity(boletaRegistro);

    // Insertar bovino 
    if (bovino) {
      const bovinoRegistro = {
        ...bovino,
        regUsuario: 0,
        boletaId: boletaDB['id'],
      };
      await this.bovinoService.createRegisterEntity(bovinoRegistro);
    }
    // Insertar Pollo
    if (pollo) {
      const polloRegistro = {
        ...pollo,
        regUsuario: 0,
        boletaId: boletaDB['id'],
      };
      await this.polloService.createRegisterEntity(polloRegistro);
    }
    //Insertar porcino
    if (porcino) {
      const porcinoRegistro = {
        ...porcino,
        regUsuario: 0,
        boletaId: boletaDB['id'],
      };
      await this.porcinoService.createRegisterEntity(porcinoRegistro);
    }
    //Insertar pecuarioOtro
    if (pecuarioOtro) {
      const pecuarioOtroRegistro = {
        ...pecuarioOtro,
        boletaId: boletaDB['id'],
        regUsuario: 0,
      };
      await this.pecuarioOtroService.createRegisterEntity(pecuarioOtroRegistro);
      //Insertar miembroHogar
      if (miembroHogar && miembroHogar.length > 0) {
        for (const miembro of miembroHogar) {
          const miembroRegistro = {
            ...miembro,
            boletaId: boletaDB['id'],
            regUsuario: 0,
          };
          await this.miembroHogarService.createRegisterEntity(miembroRegistro);
        }
      }

      // Insertar Terrenos con Cultivos y Cultivos Forestales
      for (const terreno of terrenos) {
        console.log('Procesando Terreno:', terreno);

        // Insertar el terreno primero
        const terrenoRegistro = {
          ...terreno,
          boletaId: boletaDB['id'],
          regUsuario: 0,
        };
        const terrenoDB = await this.terrenoService.createRegisterEntity(terrenoRegistro);
        console.log('Terreno insertado:', terrenoDB);

        // Insertar Cultivos asociados al terreno
        if (terreno.cultivos && terreno.cultivos.length > 0) {
          for (const cultivo of terreno.cultivos) {
            const cultivoRegistro = {
              ...cultivo,
              terId: terrenoDB.id,
              boletaId: boletaDB['id'],
              regUsuario: 0,
            };
            await this.cultivoService.createRegisterEntity(cultivoRegistro);
            console.log('Cultivo insertado:', cultivoRegistro);
          }
        }

        // Insertar Cultivos Forestales asociados al terreno
        if (terreno.cultivosForestales && terreno.cultivosForestales.length > 0) {
          for (const forestal of terreno.cultivosForestales) {
            const forestalRegistro = {
              ...forestal,
              terId: terrenoDB.id,
              boletaId: boletaDB['id'],
              regUsuario: 0,
            };
            await this.forestalService.createRegisterEntity(forestalRegistro);
            console.log('Cultivo forestal insertado:', forestalRegistro);
          }
        }
      }


      return boletaDB;
    }
  }
  // --- Nuevo endpoint para buscar boletas por código de encuestador ---
  @Get('encuestador/:codigoEncuestador')
  @ApiOperation({
    summary: 'Busca boletas por código de encuestador',
    description: 'Retorna todas las boletas asociadas a un código de encuestador específico.',
  })
  async getBoletasByEncuestador(@Param('codigoEncuestador') codigoEncuestador: number): Promise<BoletaEntity[]> {
    return this.boletaService.findByCodigoEncuestador(codigoEncuestador);
  }

  // En tu BoletaController.ts
  @Get('activos')
  @ApiOperation({
    summary: 'Retorna boletas activas',
    description: 'Retorna todas las boletas que tienen el campo activo en verdadero.'
  })
  async getBoletasActivas(): Promise<BoletaEntity[]> {
    return this.boletaService.findActivos();
  }
}