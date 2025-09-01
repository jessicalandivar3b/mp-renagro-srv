import { HttpException, HttpStatus } from '@nestjs/common';
import {
  ValidationArguments,
  ValidationOptions,
  registerDecorator,
} from 'class-validator';

/**
 * Decorador para validar si el celular inicia con 09
 * @param validationOptions
 * @returns
 */
export function IsNumeroContacto(
  inicio: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: Record<string, any>, propertyName: string) {
    registerDecorator({
      name: 'isNumeroContacto',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (!value) return true;
          // Lógica adicional para validacion
          if (typeof value !== 'string') {
            throw new HttpException(
              propertyName + ' Debe ser del tipo string',
              HttpStatus.BAD_REQUEST,
            );
          }
          if (value.toString().substring(0, inicio.length) !== inicio) {
            throw new HttpException(
              propertyName + ' Debe iniciar con ' + inicio + ' : ' + value,
              HttpStatus.BAD_REQUEST,
            );
          }
          return true;
        },
      },
    });
  };
}
