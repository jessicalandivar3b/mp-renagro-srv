import { HttpException, HttpStatus } from '@nestjs/common';
import {
  ValidationArguments,
  ValidationOptions,
  registerDecorator,
} from 'class-validator';
import { TextoUtils } from '../utils/texto.utils';

/**
 * Decorador para validar si contiene alfanumericos
 * @param validationOptions
 * @returns
 */
export function IsAlfanumerico(validationOptions?: ValidationOptions) {
  return function (object: Record<string, any>, propertyName: string) {
    registerDecorator({
      name: 'isAlfanumerico',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (!value) return true;
          if (typeof value !== 'string') {
            throw new HttpException(
              propertyName + ' Debe ser del tipo string',
              HttpStatus.BAD_REQUEST,
            );
          }
          TextoUtils.alfanumerico(value, propertyName);
          return true;
        },
      },
    });
  };
}
