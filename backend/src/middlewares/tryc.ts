import { NextFunction, Request, RequestHandler, Response } from 'express'

export const Trycatch = (handler: RequestHandler): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            await handler(req, res, next)
        } catch (err: any) {
            console.error("🔴 API Error:", err);
            res.status(500).json({ message: err.message || "Internal server error" })
        }
    }
}