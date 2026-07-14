import { HydratedDocument, InferSchemaType, model, Schema } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../Utils/enums/auth.enums";

const userSchema = new Schema(
  {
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
      enum: Object.values(GenderEnum),
      default: GenderEnum.MALE,
    },
    role: {
        type: String,
        enum: Object.values(RoleEnum),
        default: RoleEnum.USER,
    },
    phone: String,
    address: String,
    profilePicture: String,
    provider: {
      type: String,
      enum: Object.values(ProviderEnum),
      default: ProviderEnum.SYSTEM,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);
userSchema.virtual("username").set(function(value: string) {
    const [firstName, lastName] = value.split(" ") || []; 
    this.set({ firstName, lastName })
}).get(function() {
    return `${this.firstName} ${this.lastName}`;
});

export type User = InferSchemaType<typeof userSchema>;
export type UserDocument = HydratedDocument<User>;

const UserModel = model<User>("User", userSchema);

export default UserModel;