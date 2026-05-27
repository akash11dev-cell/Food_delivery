
export class AppError extends Error {
    statusCode: number;
    isOperational: boolean;
    constructor(message: string, statusCode: number) {
        super(message)
        this.statusCode = statusCode
        this.isOperational = true
        Error.captureStackTrace(this, this.constructor)
    }

}

export const gloablErrorHandler = (err: unknown, req: any, res: any) => {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            status: 'error',
            message: err.message
        })
    }
    if (err instanceof SyntaxError && 'body' in (err as any)) {
        return res.status(400).json({
            status: 'failed',
            message: 'Invalid JSON payload'
        })
    }
    return res.status(500).json({
        status: 'error',
        message: 'Internal server error'
    })
}