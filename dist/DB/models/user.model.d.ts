import { HydratedDocument, InferSchemaType, Schema } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../Utils/enums/auth.enums";
declare const userSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    toJSON: {
        virtuals: true;
    };
    toObject: {
        virtuals: true;
    };
}, {
    email: string;
    firstName: string;
    lastName: string;
    gender: GenderEnum;
    role: RoleEnum;
    provider: ProviderEnum;
    password?: string | null;
    age?: number | null;
    phone?: string | null;
    confirmEmailOTP?: string | null;
    confirmedAt?: NativeDate | null;
    resetPasswordOTP?: string | null;
    address?: string | null;
    profilePicture?: string | null;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    email: string;
    firstName: string;
    lastName: string;
    gender: GenderEnum;
    role: RoleEnum;
    provider: ProviderEnum;
    password?: string | null;
    age?: number | null;
    phone?: string | null;
    confirmEmailOTP?: string | null;
    confirmedAt?: NativeDate | null;
    resetPasswordOTP?: string | null;
    address?: string | null;
    profilePicture?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, Omit<import("mongoose").DefaultSchemaOptions, "timestamps" | "toJSON" | "toObject"> & {
    timestamps: true;
    toJSON: {
        virtuals: true;
    };
    toObject: {
        virtuals: true;
    };
}> & Omit<{
    email: string;
    firstName: string;
    lastName: string;
    gender: GenderEnum;
    role: RoleEnum;
    provider: ProviderEnum;
    password?: string | null;
    age?: number | null;
    phone?: string | null;
    confirmEmailOTP?: string | null;
    confirmedAt?: NativeDate | null;
    resetPasswordOTP?: string | null;
    address?: string | null;
    profilePicture?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    email: string;
    firstName: string;
    lastName: string;
    gender: GenderEnum;
    role: RoleEnum;
    provider: ProviderEnum;
    password?: string | null;
    age?: number | null;
    phone?: string | null;
    confirmEmailOTP?: string | null;
    confirmedAt?: NativeDate | null;
    resetPasswordOTP?: string | null;
    address?: string | null;
    profilePicture?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type User = InferSchemaType<typeof userSchema>;
export type UserDocument = HydratedDocument<User>;
declare const UserModel: import("mongoose").Model<{
    email: string;
    firstName: string;
    lastName: string;
    gender: GenderEnum;
    role: RoleEnum;
    provider: ProviderEnum;
    password?: string | null;
    age?: number | null;
    phone?: string | null;
    confirmEmailOTP?: string | null;
    confirmedAt?: NativeDate | null;
    resetPasswordOTP?: string | null;
    address?: string | null;
    profilePicture?: string | null;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    email: string;
    firstName: string;
    lastName: string;
    gender: GenderEnum;
    role: RoleEnum;
    provider: ProviderEnum;
    password?: string | null;
    age?: number | null;
    phone?: string | null;
    confirmEmailOTP?: string | null;
    confirmedAt?: NativeDate | null;
    resetPasswordOTP?: string | null;
    address?: string | null;
    profilePicture?: string | null;
} & import("mongoose").DefaultTimestampProps, {}, import("mongoose").DefaultSchemaOptions> & {
    email: string;
    firstName: string;
    lastName: string;
    gender: GenderEnum;
    role: RoleEnum;
    provider: ProviderEnum;
    password?: string | null;
    age?: number | null;
    phone?: string | null;
    confirmEmailOTP?: string | null;
    confirmedAt?: NativeDate | null;
    resetPasswordOTP?: string | null;
    address?: string | null;
    profilePicture?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, {
    email: string;
    firstName: string;
    lastName: string;
    gender: GenderEnum;
    role: RoleEnum;
    provider: ProviderEnum;
    password?: string | null;
    age?: number | null;
    phone?: string | null;
    confirmEmailOTP?: string | null;
    confirmedAt?: NativeDate | null;
    resetPasswordOTP?: string | null;
    address?: string | null;
    profilePicture?: string | null;
} & import("mongoose").DefaultTimestampProps>;
export default UserModel;
//# sourceMappingURL=user.model.d.ts.map