import { Request, NextFunction, Response } from "express";
import jwt, { JwtPayload } from 'jsonwebtoken';
import { prisma } from "../lib/prisma";

// Simplified interface - only what's actually attached
export interface IUser {
    id: string;
    name: string | null;
    email: string;
    avatar?: string | null;
    isOnline: boolean | null;
    userId: string
}
export interface AuthenticatedRequest extends Request {
    user?: IUser | null;
}

export const isAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: 'Authorization header is required' });
        }

        const token = authHeader.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Token not found' });
        }

        // jwt.verify is synchronous - no await needed
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;

        if (!decoded.id) {
            return res.status(401).json({ message: 'Invalid token payload' });
        }

        const user = await prisma.user.findFirst({
            where: { id: decoded.id },
            select: {
                id: true,
                name: true,
                email: true,
                avatar: true,
                isOnline: true
                // Exclude password, createdAt, updatedAt for security
            }
        });
        console.log("isAuth - decoded.id:", decoded.id);
        console.log("isAuth - user from db:", user);

        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }

        // Attach the actual user object from database
        req.user = user as IUser

        next();
    } catch (error) {
        // Handle specific JWT errors
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ message: 'Invalid token' });
        }
        if (error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ message: 'Token expired' });
        }
        next(error);
    }
};