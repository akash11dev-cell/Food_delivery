import express, { Request, Response } from 'express';
import userRouter from '../src/routers/router'
import { rateLimiter } from './caching_to_Memory/rateLimiter';
import dotenv from 'dotenv';
import cors from 'cors'
dotenv.config()

// Initialize the Express application
const app = express();
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests

app.use('/api/users', rateLimiter, userRouter)
// Basic GET route for the root endpoint
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ message: 'Welcome to the Express TypeScript server!' });
});

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
