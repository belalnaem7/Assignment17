import { IsEmail, IsInt, IsString,  IsStrongPassword, Max, Min } from "class-validator"



export class signupDTO{
    
    
    @IsEmail()
    email:string

    @IsStrongPassword({
        minLength:8,
        minSymbols:1,
        minUppercase:1,
        minLowercase:2,
    })
    password:string

    @IsStrongPassword()
    confiremPass:string

    @IsString({
        message:""
    })
    name:string

    @IsInt({})
    @Min(18)
    @Max(55)

    age:number
}