
import { z } from "zod"
import { createUserSchema } from "../module/users/user.validation";



const result = createUserSchema.safeParse({
    name: "    ",
    age: -5,
    email: "asbwe"
})

if (!result.success) {
    console.log("message:", result.error.issues[0]?.message);
    console.log("Messge:", z.flattenError(result.error));
}