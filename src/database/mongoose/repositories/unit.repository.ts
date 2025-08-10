import { Logger } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Connection, Model } from 'mongoose';
import { MongooseAbstractRepository } from '../mongoose-abstract-repository';
import { UnitModel } from '../models/unit.model';

export class UnitRepository extends MongooseAbstractRepository<UnitModel> {
  protected readonly logger = new Logger(UnitRepository.name);

  constructor(
    @InjectConnection() connection: Connection,
    @InjectModel(UnitModel.name) model: Model<UnitModel>,
  ) {
    super(model, connection);
  }
}
