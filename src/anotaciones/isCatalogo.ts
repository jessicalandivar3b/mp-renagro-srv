import { HttpException, HttpStatus } from '@nestjs/common';
import {
  ValidationArguments,
  ValidationOptions,
  registerDecorator,
} from 'class-validator';
import { CatalogoUtils } from '../catalogo/utils/catalogo.utils';

/**
 * Decorador para validar si existe el codigo de catalogo
 * @param validationOptions
 * @returns
 */
export function IsCatalogo(
  grupo: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: Record<string, any>, propertyName: string) {
    registerDecorator({
      name: 'isCatalogo',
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
          CatalogoUtils.catalogoValidar(value, propertyName, grupo);
          return true;
        },
      },
    });
  };
}
