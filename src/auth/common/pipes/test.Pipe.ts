import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { signupDTO } from "src/auth/authDTO/signup.dto";

@Injectable()
export class  TestPipe implements PipeTransform {
    transform(value:signupDTO , metadata:ArgumentMetadata){


        if(value.password !== value.confiremPass){
            throw new BadRequestException("password not match");
        }
        return value;
    }
}