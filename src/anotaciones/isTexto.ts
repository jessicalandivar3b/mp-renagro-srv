import { HttpException, HttpStatus } from '@nestjs/common';
import {
  ValidationArguments,
  ValidationOptions,
  registerDecorator,
} from 'class-validator';
import { TextoUtils } from '../utils/texto.utils';

/**
 * Decorador para validar si es solo texto
 * @param validationOptions
 * @returns
 */
export function IsTexto(validationOptions?: ValidationOptions) {
  return function (object: Record<string, any>, propertyName: string) {
    registerDecorator({
      name: 'isTexto',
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
          TextoUtils.texto(value, propertyName);
          return true;
        },
      },
    });
  };
}
