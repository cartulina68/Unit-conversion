import { Body, Controller, Post } from '@nestjs/common';
import { CreateUnitDto } from '../dtos/request/create-unit.dto';
import { CreateUnitUseCase } from '../usecases/create-unit.usecase';

@Controller('units')
export class CreateUnitController {
  constructor(private readonly _useCase: CreateUnitUseCase) {}

  @Post()
  async create(@Body() unit: CreateUnitDto) {
    return await this._useCase.execute(unit);
  }
}
