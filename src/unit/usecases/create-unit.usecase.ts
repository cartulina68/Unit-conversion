import { ConflictException, Injectable } from '@nestjs/common';
import { UnitRepository } from 'src/database/mongoose/repositories/unit.repository';
import { CreateUnitDto } from '../dtos/request/create-unit.dto';
import { UnitModel } from 'src/database/mongoose/models/unit.model';

@Injectable()
export class CreateUnitUseCase {
  constructor(private readonly _unitRepository: UnitRepository) {}

  async execute(unit: CreateUnitDto): Promise<UnitModel> {
    const existsUnit = await this._unitRepository.findOne({ code: unit.code });

    if (existsUnit) {
      throw new ConflictException('Ya existe esa unidad de medida');
    }

    return await this._unitRepository.create(unit);
  }
}
