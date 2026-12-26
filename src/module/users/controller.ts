import { Request, Response } from "express"
import * as userService from "./service"


export const getAllUsers = async (req: Request, res: Response) => {
    const result = await userService.getAllUsers()

    res.status(200).json({
        success: true,
        message: "Users retrieved successfully!",
        data: result
    })
}


export const createUsers = async (req: Request, res: Response) => {
    const users = await userService.createUsers(req.body)

    res.status(201).json({
        success: true,
        message: "User created successfully!",
        data: users
    })
}

export const getSingleUsers = async (req: Request, res: Response) => {
    const id = Number(req.params.id)
    if (isNaN(id)) {
        res.status(400).json({ success: false, message: "Invalid user id" })
        return
    }

    const user = await userService.getSingleUser(id)

    if (!user) {
        res.status(404).json({ success: false, message: "User not found" })
        return
    }

    res.status(200).json({
        success: true,
        message: "User retrieved successfully!",
        data: user
    })
}

export const updateUser = async (req: Request, res: Response) => {
    const id = Number(req.params.id)
    if (isNaN(id)) {
        res.status(400).json({ success: false, message: "Invalid user id" })
        return
    }

    const user = await userService.updateUser(id, req.body)

    if (!user) {
        res.status(404).json({
            success: false,
            message: "User update failed!"
        })
        return
    }

    res.status(200).json({
        success: true,
        message: "User updated successfully!",
        data: user
    })
}

export const removeUser = async (req: Request, res: Response) => {
    const id = Number(req.params.id)
    if (isNaN(id)) {
        res.status(400).json({ success: false, message: "Invalid user id" })
        return
    }

    const user = await userService.removeUser(id)

    if (!user) {
        res.status(404).json({
            success: false,
            message: "User not found!"
        })
        return
    }

    res.status(200).json({
        success: true,
        message: "User deleted successfully!"
    })
}
