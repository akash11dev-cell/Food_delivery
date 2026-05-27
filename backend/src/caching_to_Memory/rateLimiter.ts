import { NextFunction, Request, Response } from "express";
import { checkRateLimits } from "../utils/checkRateLimits";
import { AppError } from "../utils/error";

const requestes = new Map<string, { count: number, resetTime: number }>()

export const rateLimiter = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    //    const ip:string | undefined = req.ip
    //      const windows = 60*1000
    //      const now = Date.now()
    //      const limit = 5
    //      if(!ip) {res.status(400).json({message:'ip is requirede'})}
    //      const record = requestes.get(ip as string)
    //      if(!record || now > record.resetTime) {
    //          requestes.set(ip as string,{
    //              count:1,
    //              resetTime:now + windows,
    //          })
    //          return next()
    //      }
    //      if(record.count >= limit) {
    //           res.status(429).json({message:'Too many Requests...',retryAfter:Math.ceil((record.resetTime - now) / 1000)})
    //      }
    //      record.count ++;
    //      requestes.set(ip as string,record)
    //      next()
    //  }

    const apikey = req.headers['x-api-key'] as string
    if (!apikey) {
        res.status(400).json({ message: 'API key is required' })
    }
    const apiKeyId = apikey
    const userLimit = 10
    try {
        const isBlocked = await checkRateLimits(apiKeyId, userLimit)
        if (isBlocked) {
            return next(new AppError('Too many Requests...', 429))
        }
        next()
    } catch (err) {
        console.log(err);
        return next(new AppError('Internal Server Error', 500))
    }

}