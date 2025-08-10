import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class EquivalenceDto {
  @IsNumber()
  factor: number;

  @IsNotEmpty()
  @IsString()
  unitCode: string;
}

export class CreateUnitDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  code: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EquivalenceDto)
  equivalences?: EquivalenceDto[];
}
