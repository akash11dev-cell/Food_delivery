import z from "zod";
import { Trycatch } from "../middlewares/tryc";
import { userSchema } from "../schema_validation_zod/user";
import { AuthServices } from "../services/Auth/users";

export const registerUser = Trycatch(async (req, res) => {

    const { name, email, password, role = 'user' } = req.body

    const validate = userSchema.safeParse({ name, email, password, role })
    if (!validate.success) {
        return res.status(400).json({ message: 'validation error', error: validate.error })
    }
    const newUser = await new AuthServices().createUser({ name, email, password, role })
    const adminStatus = await new AuthServices().isAdmin(email)

    return res.status(201).json({ success: true, message: 'user created successfully', data: newUser, isAdmin: adminStatus })
})

