import { Request, Response } from "express"
import * as userService from "./user.service"
import { sendResponse } from "../../utils/sendResponse";



export const getAllUsers = async (req: Request, res: Response) => {
    const result = await userService.getAllUsers()
    res.status(200).json({
        success: true,
        message: "Users retrieved successfully!",
        data: result
    })
}

// new user create

export const createUsers = async (req: Request, res: Response) => {
    const result = await userService.createUsers(req.body)
    if (!result) {
        sendResponse(res, {
            statusCode: 404,
            success: false,
            message: "User created Field!"
        })
        return
    }
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User created successfully!",
        data: result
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
    const result = await userService.updateUser(id, req.body)

    if (!result.ok) {
        const statusCode = result.reason === "NOT_FOUND" ? 404 : 409
        res.status(statusCode).json({
            success: true,
            message: result.error,
        })
        result
    }

    res.status(200).json({
        success: true,
        message: "User updated successfully!",
        data: result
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
