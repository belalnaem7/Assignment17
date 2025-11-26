import { Body, Controller, Get, Post, Req, UsePipes, ValidationPipe } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { signupDTO } from "./authDTO/signup.dto";
import { LoginDto } from "./authDTO/login.dto";
import { ConfirmEmailDto } from "./authDTO/confirmEmail.dto";






@Controller('auth')

export class AuthController{
    constructor(private readonly authServvice:AuthService){}

    @Post('/signup')
    async signup(@Body() signupDTO:signupDTO){
        
        return this.authServvice.signup(signupDTO)
        
    }
   @Post('login')
   async login(@Body() loginDto:LoginDto){
    return this.authServvice.login(loginDto)
   }
   @Post('confirm-email')
   async confirmEmail(@Body() confirmDto:ConfirmEmailDto){
    return this.authServvice.confirmEmail(confirmDto)
   }

}