export interface IUser {
    id: string;
    email: string;
    username: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface IAuthRequest {
    email: string;
    password: string;
}
export interface IUserResponse {
    id: string;
    email: string;
    username: string;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=index.d.ts.map