import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule, SchemaFactory } from '@nestjs/mongoose';
import { MongooseConnectionConfigService } from './mongoose/mongoose-connection-config.service';
import { UnitModel } from './mongoose/models/unit.model';
import { UnitRepository } from './mongoose/repositories/unit.repository';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useClass: MongooseConnectionConfigService,
    }),
    MongooseModule.forFeature([
      {
        name: UnitModel.name,
        schema: SchemaFactory.createForClass(UnitModel),
      },
    ]),
  ],
  exports: [UnitRepository],
  providers: [UnitRepository],
})
export class DatabaseModule {}
