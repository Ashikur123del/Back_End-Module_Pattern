
import * as usersRepositories from "@/module/users/user.repositories"
import {
    createUserInputType,
    updateUserInputType
} from "@/module/users/user.validation"

export const getAllUsers = () => {
    return usersRepositories.findAll()
}

export const getSingleUser = (id: number) => {
    return usersRepositories.findById(id)
}

// Create User
export const createUsers = async (payload: createUserInputType) => {
    return usersRepositories.createUser(payload)
}

// Update User
export const updateUser = async (
    id: number,
    payload: updateUserInputType
) => {
    const existing = await usersRepositories.findById(id)

    if (!existing) {
        return {
            ok: false as const,
            reason: "NOT_FOUND" as const,
            error: "User Not Found!"
        }
    }

    if (payload.email !== undefined) {
        const emailOwner = await usersRepositories.findByEmail(payload.email)

        if (emailOwner && emailOwner.id !== id) {
            return {
                ok: false as const,
                reason: "EMAIL_TAKEN" as const,
                error: "Email Already In Use!"
            }
        }
    }

    const updated = await usersRepositories.update(id, payload)

    if (!updated) {
        return {
            ok: false as const,
            reason: "NOT_FOUND" as const,
            error: "User Not Found!"
        }
    }

    return {
        ok: true as const,
        data: updated
    }
}

// Delete User
export const removeUser = async (id: number) => {
    const existing = await usersRepositories.findById(id)

    if (!existing) {
        return {
            ok: false as const,
            reason: "USER_NOT_FOUND" as const,
            error: "User Not Found!"
        }
    }

    await usersRepositories.remove(id)

    return {
        ok: true as const,
        message: "User Deleted Successfully!"
    }
}
