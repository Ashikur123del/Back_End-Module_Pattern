
import { z } from "zod"


const nameSchema = z.string()

const result = nameSchema.parse(10)

console.log(result);