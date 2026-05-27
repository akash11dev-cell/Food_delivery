import z from "zod";

export const userSchema = z.object({
    id: z.number().positive(),
    name: z.string().min(5, 'minimum 5 char').max(10, 'maximum is 10'),
    email: z.string().email(),
    password: z.string().min(8, 'minimum 8 char').max(20, 'maximum is 20'),
    role: z.enum(['admin', 'user']).optional(),
    isAdmin: z.boolean(),
    skils: z.array(z.string()).min(1)
})

type UserDTO = z.infer<typeof userSchema>