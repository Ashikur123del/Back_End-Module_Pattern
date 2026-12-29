import { Request, Response } from "express"
import * as userService from "@/module/users/user.service"
import { sendResponse } from "@/utils/sendResponse"




export const getAllUsers = async (req: Request, res: Response) => {
    const result = await userService.getAllUsers()
    sendResponse(res, {
        statusCode: 200,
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
        statusCode: 201,
        success: true,
        message: "User created successfully!",
        data: result
    })
}

export const getSingleUsers = async (req: Request, res: Response) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return sendResponse(res, {
            statusCode: 400,
            success: false,
            message: "Invalid User ID"
        })
    }

    const user = await userService.getSingleUser(id)

    if (!user) {
        sendResponse(res, {
            statusCode: 404,
            success: false,
            message: "User Not Found!"
        })
        return
    }
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User Retrieved SuccessFully!",
        data: user
    })
}

export const updateUser = async (req: Request, res: Response) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return sendResponse(res, {
            statusCode: 400,
            success: false,
            message: "Invalid User ID"
        })
    }

    const result = await userService.updateUser(id, req.body)

    if (!result.ok) {
        const statusCode = result.reason === "NOT_FOUND" ? 404 : 409
        return sendResponse(res, {
            statusCode,
            success: false,
            message: result.error
        })
    }

    return sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User updated successfully!",
        data: result.data
    })
}

export const removeUser = async (req: Request, res: Response) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return sendResponse(res, {
            statusCode: 400,
            success: false,
            message: "Invalid User ID"
        })
    }

    const user = await userService.removeUser(id)

    if (!user) {
        return sendResponse(res, {
            statusCode: 404,
            success: false,
            message: "User Not Found!"
        })
    }

    return sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User deleted successfully!"
    })
}
