import { prisma } from "../lib/prisma";
import { AppError } from "../utils/error";

export class UserRepository {
    async createUser(user: { name: string, email: string, password: string, role?: string }) {
        const users = await prisma.user.create({
            data: {
                name: user?.name,
                email: user?.email,
                password: user?.password,
                role: user?.role
            }
        })
        return users
    }
    async checkAdminStatus(email: string) {
        if (!email) {
            new AppError('email is required', 400)
        }
        const adminEmails = process.env.ADMIN_EMAILS ? process.env.ADMIN_EMAILS.split(',').map(e => e.trim().toLowerCase()) : []
        return adminEmails.includes(email.toLowerCase())
    }
    async findUsers() {
        return
    }
    async findUserByIdOrEmail(id?: string, email?: string) {
        const whereClause: any = { id };
        if (email) {
            whereClause.email = email;
        }
        return await prisma.user.findUnique({ where: whereClause })
    }
}