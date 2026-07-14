"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseRepository = void 0;
class DatabaseRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async findOne({ filter = {}, select, options, }) {
        const query = this.model.findOne(filter);
        if (select)
            query.select(select);
        if (options)
            query.setOptions(options);
        return query.exec();
    }
    async findById({ id, select, options, }) {
        const query = this.model.findById(id);
        if (select)
            query.select(select);
        if (options)
            query.setOptions(options);
        return query.exec();
    }
    async find({ filter = {}, select, options, }) {
        const query = this.model.find(filter);
        if (select)
            query.select(select);
        if (options)
            query.setOptions(options);
        return query.exec();
    }
    async create(data) {
        return this.model.create(data);
    }
    async insertMany(data) {
        return this.model.insertMany(data);
    }
    async updateOne({ filter, update, options, }) {
        const query = this.model.updateOne(filter, update);
        if (options)
            query.setOptions(options);
        return query.exec();
    }
    async findOneAndUpdate({ filter, update, select, options, }) {
        const query = this.model.findOneAndUpdate(filter, update, {
            new: true,
            runValidators: true,
            ...options,
        });
        if (select)
            query.select(select);
        return query.exec();
    }
    async findByIdAndUpdate({ id, update, select, options, }) {
        const query = this.model.findByIdAndUpdate(id, update, {
            new: true,
            runValidators: true,
            ...options,
        });
        if (select)
            query.select(select);
        return query.exec();
    }
    async deleteOne({ filter, options, }) {
        const query = this.model.deleteOne(filter);
        if (options)
            query.setOptions(options);
        return query.exec();
    }
    async deleteMany({ filter, options, }) {
        const query = this.model.deleteMany(filter);
        if (options)
            query.setOptions(options);
        return query.exec();
    }
    async findOneAndDelete({ filter, options, }) {
        const query = this.model.findOneAndDelete(filter);
        if (options)
            query.setOptions(options);
        return query.exec();
    }
    async exists(filter) {
        return this.model.exists(filter);
    }
    async count(filter = {}) {
        return this.model.countDocuments(filter);
    }
}
exports.DatabaseRepository = DatabaseRepository;
//# sourceMappingURL=database.repo.js.map