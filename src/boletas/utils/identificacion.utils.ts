import { HttpException, HttpStatus } from '@nestjs/common';
import { Parametros } from 'utils/parametros';
import { PersonaDto } from '../dto/persona.dto';
import { Dinardap } from './boleta.interface.utils';

export class IdentificacionUtil {
  static validarCedulaDinardap(persona: PersonaDto, dinardap: Dinardap) {
    try {
      const dataPersona: string =
        persona.primerApellido.trim() +
        ' ' +
        persona.segundoApellido.trim() +
        ' ' +
        persona.primerNombre.trim() +
        ' ' +
        persona.segundoNombre.trim();
      const dataDinardap: string = dinardap.nombre;
      if (dataPersona.toUpperCase() === dataDinardap.toUpperCase().trim()) {
        return true;
      } else {
        throw new HttpException(
          'Los datos de persona por Dinardap no coinciden con el valor: ' +
            persona.identificacion,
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
   * Decide a que validacion pertenece
   * @param valor Cedula o RUC
   * @param codIdentificacion Tipo de identificacion
   * @returns True si OK
   */
  static validarIdentificacion(
    valor: string,
    codIdentificacion: string,
  ): boolean {
    //Cedula
    if (codIdentificacion === Parametros.TIPO_IDEN_CEDULA) {
      return IdentificacionUtil.validarCedulaEcuatoriana(valor);
    }
    //RUC
    if (codIdentificacion === Parametros.TIPO_IDEN_RUC) {
      return IdentificacionUtil.validarRUC(valor);
    }
    //SIN INFORMACION
    if (codIdentificacion === Parametros.TIPO_IDEN_SIN_INFO) {
      return IdentificacionUtil.validarSinInformacion(valor);
    }
    return true;
  }
  /**
   * Validar que los 10 digitos sean 9s
   * @param valor Ingresa campo
   * @returns true si cumple, BadRequestException si no cumple condicion
   */
  static validarSinInformacion(valor: string) {
    try {
      if (valor.length !== 10) {
        throw new HttpException(
          'La identificacion de indocumentado ' +
            valor +
            ' no cumple con el numero de digitos validos. 10',
          HttpStatus.BAD_REQUEST,
        );
      }
      const allNines = valor.split('').every((char) => char === '9');
      if (!allNines) {
        throw new HttpException(
          'La identificacion de indocumentado ' +
            valor +
            ' contiene caracteres no validos, todos deben ser 9 ',
          HttpStatus.BAD_REQUEST,
        );
      }
      return allNines;
    } catch (error) {
      throw new HttpException(
        error.message,
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  /**
   * Valida RUC Ecuador
   * @param ruc RUC valor
   * @returns
   */
  static validarRUC(ruc: string) {
    try {
      const expresionRegular = new RegExp(Parametros.EXP_REGULAR_NUMEROS, 'g');
      const valorRuc = ruc.replace(expresionRegular, '');
      if (valorRuc.length > 0) {
        throw new HttpException(
          'RUC contiene caracteres no validos: ' + valorRuc,
          HttpStatus.BAD_REQUEST,
        );
      }
      // Verifique si el RUC consta de 13 dígitos
      if (ruc.length === 13) {
        const dto = ruc.length;
        let acu = 0;
        for (let i = 0; i < dto; i++) {
          let valor = ruc.substring(i, i + 1);
          if (/^[0-9]$/.test(valor)) {
            acu = acu + 1;
          }
        }
        if (acu === dto) {
          while (ruc.substring(10, 13) !== '001') {
            throw new HttpException(
              'RUC Los tres últimos dígitos no tienen el código del RUC 001.',
              HttpStatus.BAD_REQUEST,
            );
          }
          while (parseInt(ruc.substring(0, 2)) > 24) {
            throw new HttpException(
              'RUC Los dos primeros dígitos no pueden ser mayores a 24.',
              HttpStatus.BAD_REQUEST,
            );
          }
          return true;
        }
      } else {
        throw new HttpException(
          'RUC: ' + ruc + ' no cumple con el numero de digitos validos.',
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
   * Validar cedula Ecuador
   * @param cedula Ingresa valor de cedula
   * @returns True si correcta, BadRequestException si falsa
   */
  static validarCedulaEcuatoriana(cedula: string) {
    try {
      if (!cedula) return true;
      const expresionRegular = new RegExp(Parametros.EXP_REGULAR_NUMEROS, 'g');
      const valorCedula = cedula.replace(expresionRegular, '');
      if (valorCedula.length > 0) {
        throw new HttpException(
          'La cedula contiene caracteres no validos: ' + valorCedula,
          HttpStatus.BAD_REQUEST,
        );
      }
      if (cedula.length === 10) {
        // validar region
        const digitoRegion = cedula.substring(0, 2);
        if (Number(digitoRegion) >= 1 && Number(digitoRegion) <= 24) {
          // Ultimo digito de cedula
          const ultimoDigito = Number(cedula.substring(9, 10));

          // Agrupar en pares
          const pares =
            Number(cedula.substring(1, 2)) +
            Number(cedula.substring(3, 4)) +
            Number(cedula.substring(5, 6)) +
            Number(cedula.substring(7, 8));

          // Agrupa los dígitos impares, los multiplicas por un factor de 2 y restas 9 si el resultado es mayor que 9
          let numeroUno: any = cedula.substring(0, 1);
          numeroUno = numeroUno * 2;
          if (numeroUno > 9) {
            numeroUno = numeroUno - 9;
          }

          let numeroTres: any = cedula.substring(2, 3);
          numeroTres = numeroTres * 2;
          if (numeroTres > 9) {
            numeroTres = numeroTres - 9;
          }

          let numeroCinco: any = cedula.substring(4, 5);
          numeroCinco = numeroCinco * 2;
          if (numeroCinco > 9) {
            numeroCinco = numeroCinco - 9;
          }

          let numeroSiete: any = cedula.substring(6, 7);
          numeroSiete = numeroSiete * 2;
          if (numeroSiete > 9) {
            numeroSiete = numeroSiete - 9;
          }

          let numeroNueve: any = cedula.substring(8, 9);
          numeroNueve = numeroNueve * 2;
          if (numeroNueve > 9) {
            numeroNueve = numeroNueve - 9;
          }

          const impares =
            numeroUno + numeroTres + numeroCinco + numeroSiete + numeroNueve;

          // suma el total
          const sumaTotal = pares + impares;

          // primer digito
          const primerDigitoSuma = String(sumaTotal).substring(0, 1);

          // Decada inmediata
          const decena = (Number(primerDigitoSuma) + 1) * 10;

          // Obtenga la diferencia entre la década inmediata y la suma total. Esto nos da el dígito de validación.
          let digitoValidador = decena - sumaTotal;

          // Si validacion igual a 10, pasar a 0
          if (digitoValidador === 10) {
            digitoValidador = 0;
          }
          // Validar que el dígito de validación sea igual al último dígito de la cédula
          if (digitoValidador === ultimoDigito) {
            return true;
          } else {
          }
        }
      } else {
        throw new HttpException(
          'Cedula: ' + cedula + ' no cumple con el numero de digitos validos.',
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
}
