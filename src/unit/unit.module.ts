import { Module } from '@nestjs/common';
import { CreateUnitController } from './controllers/create-unit.controller';
import { CreateUnitUseCase } from './usecases/create-unit.usecase';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  controllers: [CreateUnitController],
  providers: [CreateUnitUseCase],
  imports: [DatabaseModule],
})
export class UnitModule {}
