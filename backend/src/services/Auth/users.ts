import { UserRepository } from "../../repositories/user";
import bcrypt from 'bcryptjs';
export class AuthServices {
    private userRepo: UserRepository;
    constructor() {
        this.userRepo = new UserRepository();
    }
    // create user
    async createUser(users: { name: string, email: string, password: string, role?: string }) {
        const user = await this.userRepo.findUserByIdOrEmail(users?.email)
        if (user) {
            throw new Error('User already exists')
        }
        const hashedPassword = await bcrypt.hash(users.password, 10);
        // Strip out any non-schema fields (like `role`) before creating in Prisma
        return await this.userRepo.createUser({ name: users.name, email: users.email, password: hashedPassword, role: users.role || 'user' });
    }

    // check admin Status
    isAdmin(email: string) {

        return this.userRepo.checkAdminStatus(email)
    }
}