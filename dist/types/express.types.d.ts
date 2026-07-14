import { UserDocument } from "../DB/models/user.model";
import { CustomJwtPayload } from "../Utils/services/token";
declare module "express-serve-static-core" {
    interface Request {
        user?: UserDocument;
        decoded?: CustomJwtPayload;
    }
}
//# sourceMappingURL=express.types.d.ts.map