import { Router } from "express"
import * as userController from "./controller"

const userRouter = Router()

userRouter.get("/", userController.getAllUsers)
userRouter.get("/:id", userController.getSingleUsers)
userRouter.post("/", userController.createUsers)
userRouter.patch("/:id", userController.updateUser)
userRouter.delete("/:id", userController.removeUser)

export default userRouter