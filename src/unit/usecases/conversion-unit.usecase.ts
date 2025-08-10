import { Injectable, NotFoundException } from '@nestjs/common';
import { UnitRepository } from 'src/database/mongoose/repositories/unit.repository';

@Injectable()
export class ConversionUnitUseCase {
  constructor(private readonly _unitRepository: UnitRepository) {}

  async execute(
    fromUnitCode: string,
    toUnitCode: string,
    value: number,
  ): Promise<number> {
    const fromUnit = await this._unitRepository.findOne({ code: fromUnitCode });

    if (!fromUnit) {
      throw new NotFoundException('No existe unidad de medida');
    }

    const equivalence = fromUnit.equivalences?.find(
      (i) => i.unitCode === toUnitCode,
    );

    if (!equivalence) {
      throw new NotFoundException('No existe equivalencia');
    }

    return value * equivalence.factor;
  }
}
