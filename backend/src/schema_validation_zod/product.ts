

import z from "zod";

export const ProductSchema = z.object({
    name: z.string().min(5, 'minimum 5 char').max(10, 'maximum is 10'),
    description: z.string(),
    category: z.string(),
    price: z.number(),
    originalPrice: z.number(),
    instock: z.boolean(),
    image: z.string().optional(),
    stock: z.number()


})

type UserDTO = z.infer<typeof ProductSchema>