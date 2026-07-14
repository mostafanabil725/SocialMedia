"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
const userSchema = new mongoose_1.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    confirmEmailOTP: String,
    confirmedAt: Date,
    password: {
        type: String,
    },
    resetPasswordOTP: String,
    age: {
        type: Number,
        min: 0,
    },
    gender: {
        type: String,
        enum: Object.values(auth_enums_1.GenderEnum),
        default: auth_enums_1.GenderEnum.MALE,
    },
    role: {
        type: String,
        enum: Object.values(auth_enums_1.RoleEnum),
        default: auth_enums_1.RoleEnum.USER,
    },
    phone: String,
    address: String,
    profilePicture: String,
    provider: {
        type: String,
        enum: Object.values(auth_enums_1.ProviderEnum),
        default: auth_enums_1.ProviderEnum.SYSTEM,
    },
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
});
userSchema.virtual("username").set(function (value) {
    const [firstName, lastName] = value.split(" ") || [];
    this.set({ firstName, lastName });
}).get(function () {
    return `${this.firstName} ${this.lastName}`;
});
const UserModel = (0, mongoose_1.model)("User", userSchema);
exports.default = UserModel;
//# sourceMappingURL=user.model.js.map