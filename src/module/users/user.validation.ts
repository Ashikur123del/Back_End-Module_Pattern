import { email, z } from "zod"

export const createUserSchema = z.object({
    name: z.string({ error: "mane must be text, 1-255 characters" }).trim().min(1).max(255),
    age: z.int().min(0),
    email: z.email().max(255).toLowerCase(),
})

export type createUserInputType = z.infer<typeof createUserSchema>