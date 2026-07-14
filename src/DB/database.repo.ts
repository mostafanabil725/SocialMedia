import {
  QueryFilter,
  Model,
  ProjectionType,
  QueryOptions,
  UpdateQuery,
} from "mongoose";

export abstract class DatabaseRepository<TDocument> {
  constructor(protected readonly model: Model<TDocument>) {}

  async findOne({
    filter = {},
    select,
    options,
  }: {
    filter?: QueryFilter<TDocument>;
    select?: ProjectionType<TDocument>;
    options?: QueryOptions;
  }) {
    const query = this.model.findOne(filter);

    if (select) query.select(select);
    if (options) query.setOptions(options);

    return query.exec();
  }

  async findById({
    id,
    select,
    options,
  }: {
    id: string;
    select?: ProjectionType<TDocument>;
    options?: QueryOptions;
  }) {
    const query = this.model.findById(id);

    if (select) query.select(select);
    if (options) query.setOptions(options);

    return query.exec();
  }

  async find({
    filter = {},
    select,
    options,
  }: {
    filter?: QueryFilter<TDocument>;
    select?: ProjectionType<TDocument>;
    options?: QueryOptions;
  }) {
    const query = this.model.find(filter);

    if (select) query.select(select);
    if (options) query.setOptions(options);

    return query.exec();
  }

  async create(data: Partial<TDocument>) {
    return this.model.create(data);
  }

  async insertMany(data: Partial<TDocument>[]) {
    return this.model.insertMany(data);
  }

  async updateOne({
    filter,
    update,
    options,
  }: {
    filter: QueryFilter<TDocument>;
    update: UpdateQuery<TDocument>;
    options?: QueryOptions;
  }) {
    const query = this.model.updateOne(filter, update);

    if (options) query.setOptions(options);

    return query.exec();
  }

  async findOneAndUpdate({
    filter,
    update,
    select,
    options,
  }: {
    filter: QueryFilter<TDocument>;
    update: UpdateQuery<TDocument>;
    select?: ProjectionType<TDocument>;
    options?: QueryOptions;
  }) {
    const query = this.model.findOneAndUpdate(filter, update, {
      new: true,
      runValidators: true,
      ...options,
    });

    if (select) query.select(select);

    return query.exec();
  }

  async findByIdAndUpdate({
    id,
    update,
    select,
    options,
  }: {
    id: string;
    update: UpdateQuery<TDocument>;
    select?: ProjectionType<TDocument>;
    options?: QueryOptions;
  }) {
    const query = this.model.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
      ...options,
    });

    if (select) query.select(select);

    return query.exec();
  }

  async deleteOne({
    filter,
    options,
  }: {
    filter: QueryFilter<TDocument>;
    options?: QueryOptions;
  }) {
    const query = this.model.deleteOne(filter);

    if (options) query.setOptions(options);

    return query.exec();
  }

  async deleteMany({
    filter,
    options,
  }: {
    filter: QueryFilter<TDocument>;
    options?: QueryOptions;
  }) {
    const query = this.model.deleteMany(filter);

    if (options) query.setOptions(options);

    return query.exec();
  }

  async findOneAndDelete({
    filter,
    options,
  }: {
    filter: QueryFilter<TDocument>;
    options?: QueryOptions;
  }) {
    const query = this.model.findOneAndDelete(filter);

    if (options) query.setOptions(options);

    return query.exec();
  }

  async exists(filter: QueryFilter<TDocument>) {
    return this.model.exists(filter);
  }

  async count(filter: QueryFilter<TDocument> = {}) {
    return this.model.countDocuments(filter);
  }
}