import { Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';

export class MongooseBaseModel {
  @Prop({ type: Types.ObjectId, required: true })
  readonly _id: Types.ObjectId;
}
