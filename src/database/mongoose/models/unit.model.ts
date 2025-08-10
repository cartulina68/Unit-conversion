import { Prop, Schema } from '@nestjs/mongoose';
import { SchemaTypes } from 'mongoose';
import { MongooseBaseModel } from 'src/database/mongoose/mongoose-base-schema';

@Schema()
export class Equivalence {
  @Prop({ type: SchemaTypes.ObjectId })
  unitCode: string;

  @Prop({ type: SchemaTypes.Decimal128 })
  factor: number;
}

@Schema({
  versionKey: false,
  collection: 'units',
  timestamps: true,
})
export class UnitModel extends MongooseBaseModel {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop({ required: true, unique: true })
  code: string;

  @Prop([Equivalence])
  equivalences?: Equivalence[];

  @Prop()
  creadtedAt: Date;

  @Prop()
  updatedAt: Date;
}
