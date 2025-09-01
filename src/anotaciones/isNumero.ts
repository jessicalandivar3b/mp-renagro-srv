import { HttpException, HttpStatus } from '@nestjs/common';
import {
  ValidationArguments,
  ValidationOptions,
  registerDecorator,
} from 'class-validator';
import { NumberUtil } from 'utils/number.util';
('src/api/boleta/utils/texto.utils');

/**
 * Decorador para validar si contiene alfanumericos
 * @param validationOptions
 * @returns
 */
export function IsNumero(
  decimales: number,
  validationOptions?: ValidationOptions,
) {
  return function (object: Record<string, any>, propertyName: string) {
    registerDecorator({
      name: 'isNumero',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (!value) return true;
          NumberUtil.errNumber(
            args.object[`${propertyName}`],
            decimales,
            propertyName,
          );
          return true;
        },
      },
    });
  };
}
