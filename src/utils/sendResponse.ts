import { Response } from "express"

type TResponse<T> = {
    statusCode: number
    success: boolean
    message: string
    data?: T
    error?: unknown
}

export const sendResponse = <T>(
    res: Response,
    payload: TResponse<T>
) => {
    return res.status(payload.statusCode).json({
        success: payload.success,
        message: payload.message,
        ...(payload.data !== undefined && { data: payload.data }),
        ...(payload.error !== undefined && { error: payload.error })
    })
}