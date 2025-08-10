import { Logger } from '@nestjs/common';
import {
  FilterQuery,
  Model,
  Types,
  UpdateQuery,
  SaveOptions,
  Connection,
  ClientSession,
  QueryOptions,
} from 'mongoose';
import { MongooseBaseModel } from './mongoose-base-schema';

export abstract class MongooseAbstractRepository<
  TModel extends MongooseBaseModel,
> {
  protected readonly logger: Logger;

  constructor(
    protected readonly model: Model<TModel>,
    private readonly connection: Connection,
  ) {}

  async create(
    document: Partial<Omit<TModel, '_id'>>,
    options?: SaveOptions,
  ): Promise<TModel> {
    const createdDocument = new this.model({
      ...document,
      _id: new Types.ObjectId(),
    });

    const newDocument = await createdDocument.save(options);
    return newDocument.toObject({ flattenObjectIds: true }) as TModel;
  }

  async findOne(filterQuery: FilterQuery<TModel>): Promise<TModel> {
    const document = await this.model.findOne(filterQuery, {}, { lean: true });

    if (!document) {
      this.logger.warn('Document not found:', filterQuery);
    }

    return document as TModel;
  }

  async findOneAndUpdate(
    filterQuery: FilterQuery<TModel>,
    updateQuery: UpdateQuery<TModel>,
    options?: QueryOptions,
  ): Promise<TModel> {
    const document = await this.model.findOneAndUpdate(
      filterQuery,
      updateQuery,
      {
        ...options,
        lean: true,
        new: true,
      },
    );

    if (!document) {
      this.logger.warn(`Document not found:`, filterQuery);
    }

    return document as TModel;
  }

  async startTransaction(): Promise<ClientSession> {
    const session = await this.connection.startSession();
    session.startTransaction();
    return session;
  }
}
