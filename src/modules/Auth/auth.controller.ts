import { Router } from "express";
import AuthenticationService from "./auth.service";
import * as authValidation from "./auth.validation";
import validationMiddleware from "../../middlewares/validation.middleware";
import { authentication } from "../../middlewares/authentication.middleware";
import { TokenTypeEnum } from "../../Utils/enums/auth.enums";

const authRouter : Router = Router();

authRouter.post('/signup' ,
     validationMiddleware(authValidation.signUpSchema), 
     AuthenticationService.signUp); 
authRouter.post('/login' ,
     validationMiddleware(authValidation.loginSchema),
     AuthenticationService.login);
authRouter.patch('/confirm-email' ,
     validationMiddleware(authValidation.confirmEmailSchema),
     AuthenticationService.confirmEmail);
authRouter.post('/google-login',
     validationMiddleware(authValidation.googleLoginSchema),
     AuthenticationService.loginWithGoogle);
authRouter.post('/forgot-password',
     validationMiddleware(authValidation.forgotPasswordSchema),
     AuthenticationService.forgotPassword);
authRouter.post('/reset-password',
     validationMiddleware(authValidation.resetPasswordSchema),
     AuthenticationService.resetPassword);
authRouter.post('/resend-otp',
     validationMiddleware(authValidation.resendOtpSchema),
     AuthenticationService.resendOtp);
authRouter.patch('/logout' ,
     validationMiddleware(authValidation.logoutSchema),
     authentication(TokenTypeEnum.ACCESS),
     AuthenticationService.logoutWithRedis);
export { authRouter };
