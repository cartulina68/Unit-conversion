import { Prop, Schema } from '@nestjs/mongoose';
import { MongooseBaseModel } from 'src/database/mongoose/mongoose-base-schema';

@Schema({
  versionKey: false,
  collection: 'units',
  timestamps: true,
})
export class UnitModel extends MongooseBaseModel {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  code: string;

  @Prop()
  phoneNumber?: string;

  @Prop()
  creadtedAt: Date;

  @Prop()
  updatedAt: Date;
}
