"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
const postSchema = new mongoose_1.Schema({
    folderId: String,
    content: {
        type: String,
        trim: true,
        maxlength: 5000,
        required: function () {
            return this.attachments.length === 0;
        }
    },
    attachments: [String],
    reactions: [
        {
            userId: {
                type: mongoose_1.Types.ObjectId,
                ref: "User",
                required: true,
            },
            type: {
                type: String,
                enum: Object.values(auth_enums_1.ReactionTypeEnum),
                required: true,
            },
        },
    ],
    tags: [
        {
            type: mongoose_1.Types.ObjectId,
            ref: "User",
        },
    ],
    availability: {
        type: String,
        enum: Object.values(auth_enums_1.PostAvailabilityEnum),
        default: auth_enums_1.PostAvailabilityEnum.AVAILABLE,
    },
    createdBy: {
        type: mongoose_1.Types.ObjectId,
        ref: "User",
        required: true,
    },
    updatedBy: {
        type: mongoose_1.Types.ObjectId,
        ref: "User",
    },
    deletedBy: {
        type: mongoose_1.Types.ObjectId,
        ref: "User",
    },
    deletedAt: Date,
    restoredAt: Date,
    isEdited: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
});
const PostModel = (0, mongoose_1.model)("Post", postSchema);
exports.default = PostModel;
//# sourceMappingURL=post.model.js.map