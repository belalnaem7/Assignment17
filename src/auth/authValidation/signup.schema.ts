import z from "zod"


export const signupSchema=z.object({
    name:z.string(),
    email:z.email(),
    password:z.string().min(8),
    confiremPass:z.string().min(8),
    age:z.number().min(18).max(55).positive()
}).superRefine((args, ctx)=>{
    if(args.password !==args.confiremPass){
        ctx.addIssue({
            code:"custom",
            path:["confiremPass"],
            message:"password must be equel to confirmpass"
        })
    }
})