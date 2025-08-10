import { Controller, Get, ParseFloatPipe, Query } from '@nestjs/common';
import { ConversionUnitUseCase } from '../usecases/conversion-unit.usecase';

@Controller('units')
export class ConversionUnitController {
  constructor(private readonly _useCase: ConversionUnitUseCase) {}

  @Get('convertion')
  async convertion(
    @Query('from') fromUnitCode: string,
    @Query('to') toUnitCode: string,
    @Query('value', ParseFloatPipe) value: number,
  ): Promise<number> {
    return await this._useCase.execute(fromUnitCode, toUnitCode, value);
  }
}
