import { HttpException, HttpStatus } from '@nestjs/common';
import { BoletaDto } from '../dto/boleta.dto';
import { PecuarioBovinoDto } from '../dto/pecuarioBovino.dto';
import { PecuarioPorcinoDto } from '../dto/pecuarioPorcino.dto';

export class SumatoriasUtils {
  /**
   * Agrupar las sumas
   * @param body
   */
  static validarSumatorias(body: BoletaDto) {
    const sumatoriaUtils = new SumatoriasUtils();
    if (body.isBovinoEnTerreno) {
      sumatoriaUtils._subTotalHembras(body.bovino);
      sumatoriaUtils._subTotalMachos(body.bovino);
      sumatoriaUtils._totalGanado(body.bovino);
      sumatoriaUtils._propositoSubtotalPropio(body.bovino);
      sumatoriaUtils._propositoSubtotalAjeno(body.bovino);
      sumatoriaUtils._propositoTotal(body.bovino);
      sumatoriaUtils._totalCabezasGanado(body.bovino);
    }
    //Porcino
    if (body.isExisteGanadoPorcino) {
      sumatoriaUtils._totalHembraPorcino(body.porcino);
      sumatoriaUtils._totalMachoPorcino(body.porcino);
      sumatoriaUtils._porcinoTotales(body.porcino);
    }
  }
  /**
   * Suma machos
   * @returns
   */
  private _subTotalMachos(body: PecuarioBovinoDto) {
    try {
      const sumatoriaUtils = new SumatoriasUtils();
      var suma = 0;
      try {
        suma = body.terneros + body.toretes + body.toros;
      } catch (error) {
        throw new HttpException(
          error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      if (suma !== body.subtotalMachos) {
        throw new HttpException(
          sumatoriaUtils._diferenciaMensaje(
            suma,
            body.subtotalMachos,
            'subtotalMachos',
          ),
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Suma hembras
   * @returns
   */
  private _subTotalHembras(body: PecuarioBovinoDto) {
    try {
      const sumatoriaUtils = new SumatoriasUtils();
      var suma = 0;
      try {
        suma =
          body.terneras +
          body.vaconas +
          body.vacasEnProduccion +
          body.vacasSecas;
      } catch (error) {
        throw new HttpException(
          error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      if (suma !== body.subtotalHembras) {
        throw new HttpException(
          sumatoriaUtils._diferenciaMensaje(
            suma,
            body.subtotalHembras,
            'subtotalHembras',
          ),
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  /**
   * Calcula total ganado
   * @returns
   */
  private _totalGanado(body: PecuarioBovinoDto) {
    try {
      const sumatoriaUtils = new SumatoriasUtils();
      var suma = 0;
      try {
        suma = body.subtotalHembras + body.subtotalMachos;
      } catch (error) {
        throw new HttpException(
          error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      if (suma !== body.totalGanado) {
        throw new HttpException(
          sumatoriaUtils._diferenciaMensaje(
            suma,
            body.totalGanado,
            'totalGanado',
          ),
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Subtotal de proposito ganado propio
   * @param body
   */
  private _propositoSubtotalPropio(body: PecuarioBovinoDto) {
    try {
      const sumatoriaUtils = new SumatoriasUtils();
      var suma = 0;
      try {
        suma =
          body.propositoParaLechePropio +
          body.propositoParaCarnePropio +
          body.doblePropositoPropio;
      } catch (error) {
        throw new HttpException(
          error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      if (suma !== body.subtotalPropio) {
        throw new HttpException(
          sumatoriaUtils._diferenciaMensaje(
            suma,
            body.subtotalPropio,
            'subtotalPropio',
          ),
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Subtotal de proposito ganado ajeno
   * @param body
   */
  private _propositoSubtotalAjeno(body: PecuarioBovinoDto) {
    try {
      const sumatoriaUtils = new SumatoriasUtils();
      var suma = 0;
      try {
        suma =
          body.propositoParaLecheAjeno +
          body.propositoParaCarneAjeno +
          body.doblePropositoAjeno;
      } catch (error) {
        throw new HttpException(
          error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      if (suma !== body.subtotalAjenos) {
        throw new HttpException(
          sumatoriaUtils._diferenciaMensaje(
            suma,
            body.subtotalAjenos,
            'subtotalAjenos',
          ),
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Total proposito ganado
   * @param body
   */
  private _propositoTotal(body: PecuarioBovinoDto) {
    try {
      const sumatoriaUtils = new SumatoriasUtils();
      var suma = 0;
      try {
        suma = body.noSabeProposito + body.subtotalAjenos + body.subtotalPropio;
      } catch (error) {
        throw new HttpException(
          error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      if (suma !== body.totalGanadoProposito) {
        throw new HttpException(
          sumatoriaUtils._diferenciaMensaje(
            suma,
            body.totalGanadoProposito,
            'totalGanadoProposito',
          ),
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Total de ganado = total de proposito
   * @param body
   */
  private _totalCabezasGanado(body: PecuarioBovinoDto) {
    try {
      if (body.totalGanadoProposito > body.totalGanado) {
        throw new HttpException(
          'El total del ganado para proposito ' +
            body.totalGanadoProposito +
            ' es mayor al ganado total ' +
            body.totalGanado,
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  /**
   * Total macho porcino
   * @param body
   */
  private _totalMachoPorcino(body: PecuarioPorcinoDto) {
    try {
      const sumatoriaUtils = new SumatoriasUtils();
      var suma = 0;
      try {
        suma = body.menos2MesMachoPorcino + body.mas2MesMachoPorcino;
      } catch (error) {
        throw new HttpException(
          error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      if (suma !== body.totalMachoPorcino) {
        throw new HttpException(
          sumatoriaUtils._diferenciaMensaje(
            suma,
            body.totalMachoPorcino,
            'totalMachoPorcino',
          ),
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Total hembra porcino
   * @param body
   */
  private _totalHembraPorcino(body: PecuarioPorcinoDto) {
    try {
      const sumatoriaUtils = new SumatoriasUtils();
      var suma = 0;
      try {
        suma = body.menos2MesesHembrasPorcino + body.mas2MesHembraPorcino;
      } catch (error) {
        throw new HttpException(
          error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      if (suma !== body.totalHembraPorcino) {
        throw new HttpException(
          sumatoriaUtils._diferenciaMensaje(
            suma,
            body.totalHembraPorcino,
            'totalHembraPorcino',
          ),
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Validar reproductores y propios en ganado porcino
   * @param body
   */
  private _porcinoTotales(body: PecuarioPorcinoDto) {
    try {
      const listError: string[] = [];
      var mensajeError = null;
      if (body.reproductorMachoPorcino > body.totalMachoPorcino) {
        mensajeError =
          'El total del ganado porcino reproductor macho ' +
          body.reproductorMachoPorcino +
          ' es mayor al ganado porcino macho total ' +
          body.totalMachoPorcino +
          '.';
        listError.push(mensajeError);
      }
      if (body.reproductorHembraPorcino > body.totalHembraPorcino) {
        mensajeError =
          'El total del ganado porcino reproductor hembra ' +
          body.reproductorHembraPorcino +
          ' es mayor al ganado porcino hembra total ' +
          body.totalHembraPorcino +
          '.';
        listError.push(mensajeError);
      }
      if (body.propioMachoPorcino > body.totalMachoPorcino) {
        mensajeError =
          'El total del ganado propio porcino macho ' +
          body.propioMachoPorcino +
          ' es mayor al ganado porcino macho total ' +
          body.totalMachoPorcino +
          '.';
        listError.push(mensajeError);
      }
      if (body.propioHembraPorcino > body.totalHembraPorcino) {
        mensajeError =
          'El total del ganado propio porcino hembra ' +
          body.propioHembraPorcino +
          ' es mayor al ganado porcino macho total ' +
          body.totalHembraPorcino +
          '.';
        listError.push(mensajeError);
      }
      // Mensaje
      if (listError.length > 0) {
        throw new HttpException(listError.join(' - '), HttpStatus.BAD_REQUEST);
      }
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Diferencia entre resultados de sumatorias
   * @param suma Valor calculado en API
   * @param valor Valor recibido
   * @returns
   */
  private _diferenciaMensaje(
    suma: number,
    valor: number,
    variable: string,
  ): string {
    var diferencia = suma - valor;
    console.log('---' + variable + '---');
    console.log('calculado: ' + suma);
    console.log('recibido : ' + valor);
    return (
      variable +
      ' Valor sumado no concuerda con la suma total por ' +
      diferencia
    );
  }
}
