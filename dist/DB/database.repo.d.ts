import { QueryFilter, Model, ProjectionType, QueryOptions, UpdateQuery } from "mongoose";
export declare abstract class DatabaseRepository<TDocument> {
    protected readonly model: Model<TDocument>;
    constructor(model: Model<TDocument>);
    findOne({ filter, select, options, }: {
        filter?: QueryFilter<TDocument>;
        select?: ProjectionType<TDocument>;
        options?: QueryOptions;
    }): Promise<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    findById({ id, select, options, }: {
        id: string;
        select?: ProjectionType<TDocument>;
        options?: QueryOptions;
    }): Promise<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    find({ filter, select, options, }: {
        filter?: QueryFilter<TDocument>;
        select?: ProjectionType<TDocument>;
        options?: QueryOptions;
    }): Promise<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>>[]>;
    create(data: Partial<TDocument>): Promise<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>>>;
    insertMany(data: Partial<TDocument>[]): Promise<import("mongoose").MergeType<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>>, Omit<Partial<TDocument>, "_id">>[]>;
    updateOne({ filter, update, options, }: {
        filter: QueryFilter<TDocument>;
        update: UpdateQuery<TDocument>;
        options?: QueryOptions;
    }): Promise<import("mongoose").UpdateWriteOpResult>;
    findOneAndUpdate({ filter, update, select, options, }: {
        filter: QueryFilter<TDocument>;
        update: UpdateQuery<TDocument>;
        select?: ProjectionType<TDocument>;
        options?: QueryOptions;
    }): Promise<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    findByIdAndUpdate({ id, update, select, options, }: {
        id: string;
        update: UpdateQuery<TDocument>;
        select?: ProjectionType<TDocument>;
        options?: QueryOptions;
    }): Promise<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    deleteOne({ filter, options, }: {
        filter: QueryFilter<TDocument>;
        options?: QueryOptions;
    }): Promise<import("mongodb").DeleteResult>;
    deleteMany({ filter, options, }: {
        filter: QueryFilter<TDocument>;
        options?: QueryOptions;
    }): Promise<import("mongodb").DeleteResult>;
    findOneAndDelete({ filter, options, }: {
        filter: QueryFilter<TDocument>;
        options?: QueryOptions;
    }): Promise<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    exists(filter: QueryFilter<TDocument>): Promise<{
        _id: import("mongodb").InferIdType<TDocument>;
    } | null>;
    count(filter?: QueryFilter<TDocument>): Promise<number>;
}
//# sourceMappingURL=database.repo.d.ts.map