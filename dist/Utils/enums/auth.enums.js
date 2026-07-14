"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReactionTypeEnum = exports.PostAvailabilityEnum = exports.ProviderEnum = exports.LogoutTypeEnum = exports.TokenTypeEnum = exports.SignatureEnum = exports.RoleEnum = exports.GenderEnum = void 0;
var GenderEnum;
(function (GenderEnum) {
    GenderEnum["MALE"] = "MALE";
    GenderEnum["FEMALE"] = "FEMALE";
})(GenderEnum || (exports.GenderEnum = GenderEnum = {}));
var RoleEnum;
(function (RoleEnum) {
    RoleEnum["USER"] = "USER";
    RoleEnum["ADMIN"] = "ADMIN";
})(RoleEnum || (exports.RoleEnum = RoleEnum = {}));
var SignatureEnum;
(function (SignatureEnum) {
    SignatureEnum["USER"] = "USER";
    SignatureEnum["ADMIN"] = "ADMIN";
})(SignatureEnum || (exports.SignatureEnum = SignatureEnum = {}));
var TokenTypeEnum;
(function (TokenTypeEnum) {
    TokenTypeEnum["ACCESS"] = "ACCESS";
    TokenTypeEnum["REFRESH"] = "REFRESH";
})(TokenTypeEnum || (exports.TokenTypeEnum = TokenTypeEnum = {}));
var LogoutTypeEnum;
(function (LogoutTypeEnum) {
    LogoutTypeEnum["ALLDEVICES"] = "ALLDEVICES";
    LogoutTypeEnum["CURRENTDEVICE"] = "CURRENTDEVICE";
})(LogoutTypeEnum || (exports.LogoutTypeEnum = LogoutTypeEnum = {}));
var ProviderEnum;
(function (ProviderEnum) {
    ProviderEnum["SYSTEM"] = "SYSTEM";
    ProviderEnum["GOOGLE"] = "GOOGLE";
})(ProviderEnum || (exports.ProviderEnum = ProviderEnum = {}));
;
var PostAvailabilityEnum;
(function (PostAvailabilityEnum) {
    PostAvailabilityEnum["AVAILABLE"] = "AVAILABLE";
    PostAvailabilityEnum["UNAVAILABLE"] = "UNAVAILABLE";
})(PostAvailabilityEnum || (exports.PostAvailabilityEnum = PostAvailabilityEnum = {}));
var ReactionTypeEnum;
(function (ReactionTypeEnum) {
    ReactionTypeEnum["LIKE"] = "LIKE";
    ReactionTypeEnum["LOVE"] = "LOVE";
    ReactionTypeEnum["HAHA"] = "HAHA";
    ReactionTypeEnum["WOW"] = "WOW";
    ReactionTypeEnum["SAD"] = "SAD";
    ReactionTypeEnum["ANGRY"] = "ANGRY";
})(ReactionTypeEnum || (exports.ReactionTypeEnum = ReactionTypeEnum = {}));
//# sourceMappingURL=auth.enums.js.map