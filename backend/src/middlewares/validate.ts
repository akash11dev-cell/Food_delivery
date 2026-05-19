import { Request, Response, NextFunction } from "express";
import z, { ZodError } from "zod";

export const validateSchema = (schema: z.ZodSchema<any>) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const validatedData = schema.parse(req.body);
            req.body = validatedData;
            next()
        } catch (error) {
            if (error instanceof ZodError) {
                const formattedErrors = error?.issues.map(err => ({
                    field: err.path.join('.'),
                    message: err.message
                }))
                return res.status(400).json({ errors: formattedErrors, message: 'Validation failed', success: false })
            }

            next(error)
        }
    }
}