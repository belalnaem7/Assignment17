import { BadRequestException, Injectable, Req, UnauthorizedException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from 'mongoose';
import { User } from "src/models/user.model";
import  * as bcrypt from "bcrypt";




@Injectable()
export class AuthService{


   constructor(@InjectModel(User.name) private readonly userModel:Model<User>){}

  
   async signup(data) {
      const { name , email , password,confirmPass , age } = data;

      if(password !== confirmPass){
         throw new BadRequestException('password must be equal confirmPass')
      }

      const isExist = await this.userModel.findOne({email})
      if(isExist){
         throw new BadRequestException('Email alredy exists')
      }
      const hashPass = await bcrypt.hash(password, 10);
      const user = await this.userModel.create({
         name,
         email,
         password:hashPass,
         confirmPass ,
         age,
      });

      return user

   }

   async login(data) {
      const { email , password } = data

      const user = await this.userModel.findOne({email});
      if(!user){
         throw new BadRequestException('email not found')
      }
      const comparePass = await bcrypt.compare(password,user.password);
      if (!comparePass) {
         throw new UnauthorizedException('Invalid password')
      }

      return user 

   }
   async confirmEmail(data){
      const { email } = data
      const user = await this.userModel.findOne({email})
      if(!user){
         throw new BadRequestException(" email not found")
      }

      return " Email confirmed "
   }

   

}