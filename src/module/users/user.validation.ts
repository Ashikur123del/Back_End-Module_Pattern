import { email, object, z } from "zod"

export const createUserSchema = z.object({
    name: z.string({ error: "mane must be text, 1-255 characters" }).trim().min(1).max(255),
    age: z.int().min(0),
    email: z.email().max(255).toLowerCase(),
})

export const updateUserSchema = createUserSchema.exactPartial()
    .refine((data) => Object.keys(data).length > 0, {
        error: "Send at least one field to update",
    })

export type createUserInputType = z.infer<typeof createUserSchema>

export type updateUserInputType = z.infer<typeof updateUserSchema>