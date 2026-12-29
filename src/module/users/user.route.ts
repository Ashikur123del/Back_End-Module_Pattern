import { Router } from "express"
import * as userController from "@/module/users/user.controller"
import { validateRequest } from "@/middlewares/validateRequest"
import { createUserSchema, updateUserSchema } from "@/module/users/user.validation"


const userRouter = Router()

userRouter.get("/", userController.getAllUsers)
userRouter.get("/:id", userController.getSingleUsers)
userRouter.post("/", validateRequest(createUserSchema), userController.createUsers)
userRouter.patch("/:id", validateRequest(updateUserSchema), userController.updateUser)
userRouter.delete("/:id", userController.removeUser)

export default userRouter