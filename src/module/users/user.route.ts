import { Router } from "express"
import * as userController from "./user.controller"
import { validateRequest } from "../../middlewares/validateRequest"
import { createUserSchema } from "./user.validation"

const userRouter = Router()

userRouter.get("/", userController.getAllUsers)
userRouter.get("/:id", userController.getSingleUsers)
userRouter.post("/", validateRequest(createUserSchema), userController.createUsers)
userRouter.patch("/:id", userController.updateUser)
userRouter.delete("/:id", userController.removeUser)

export default userRouter