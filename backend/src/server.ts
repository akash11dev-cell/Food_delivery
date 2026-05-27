// import express, { Request, Response } from 'express';
// import userRouter from '../src/routers/router'
// import { rateLimiter } from './caching_to_Memory/rateLimiter';
// import dotenv from 'dotenv';
// import cors from 'cors'
// dotenv.config()

// import { ProductSchema } from "./schema_validation_zod/product";
// import { gloablErrorHandler } from './middlewares/Error';

// // Initialize the Express application
// const app = express();
// app.use(cors({
//   origin: 'http://localhost:5173',
//   credentials: true
// }))
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// const PORT = process.env.PORT || 3000;

// // Middleware to parse incoming JSON requests

// //app.use('/api/users', rateLimiter, userRouter)
// // Basic GET route for the root endpoint
// app.get('/', (req: Request, res: Response) => {
//   res.status(200).json({ message: 'Welcome to the Express TypeScript server!' });
// });

// // global error
// app.use(gloablErrorHandler)
// // Start the server and listen on the specified port
// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });
import url from 'url'

import { createServer } from 'http'
import { userSchema } from './schema_validation_zod/user';

interface Iuser {
    id: number,
    username: string;
    email: string;
    password: string;
    age: number;
    isAdmin: boolean;
    skils: string[]
}
const server = createServer((req, res) => {
    const parsedUrl = url.parse(req.url ?? '', true)
    if (req.method === 'GET' && parsedUrl.pathname === '/api/status') {
        const validUser: Iuser = {
            id: 101,
            username: 'dev_akash',
            email: 'hoke@gmail.com',
            age: 24,
            isAdmin: true,
            password: 'hddkddd',
            skils: ['html', 'css']
        }
        res.writeHead(200, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ status: 'running', uptime: 123, validUser }))
    } else if (req.method === 'POST' && parsedUrl.pathname === '/api/create-user') {
        let body = ''

        req.on('data', chunk => {
            body += chunk.toString()
        })

        req.on('end', () => {
            try {
                const parsedJson = JSON.parse(body)
                const parsedBody = userSchema.safeParse(parsedJson)
                if (!parsedBody.success) {
                    res.writeHead(400, { 'content-type': 'application/json' })
                    return res.end(JSON.stringify({ errors: parsedBody.error.issues[0] }))
                }
                const tasks = {
                    id: parsedBody.data.id ?? '',
                    name: parsedBody.data.name,
                    email: parsedBody.data.email,
                    password: parsedBody.data.password,
                    isAdmin: parsedBody.data.isAdmin,
                    skils: parsedBody.data.skils
                }
                res.writeHead(200, { 'content-type': 'application/json' })
                res.end(JSON.stringify({ success: true, data: tasks }))
            } catch (error) {
                console.error(error)
                res.writeHead(400, { 'content-type': 'application/json' })
                res.end(JSON.stringify({ error: 'invalid json' }))
            }
        })

    } else {
        res.end({ error: 'not found.' })
    }
})

server.listen(3000, () => console.log('server is running on 3000'))