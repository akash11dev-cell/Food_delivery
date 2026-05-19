import {NextFunction,Request,Response} from "express";

const requestes = new Map<string,{count:number,resetTime:number}>()

 export const rateLimiter = (req:Request, res:Response,next:NextFunction):void => {
   const ip:string | undefined = req.ip
     const windows = 60*1000
     const now = Date.now()
     const limit = 5
     if(!ip) {res.status(400).json({message:'ip is requirede'})}
     const record = requestes.get(ip as string)
     if(!record || now > record.resetTime) {
         requestes.set(ip as string,{
             count:1,
             resetTime:now + windows,
         })
         return next()
     }
     if(record.count >= limit) {
          res.status(429).json({message:'Too many Requests...',retryAfter:Math.ceil((record.resetTime - now) / 1000)})
     }
     record.count ++;
     requestes.set(ip as string,record)
     next()
 }