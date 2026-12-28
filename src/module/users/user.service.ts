import { NewUser, usersTable } from "../../db/schema/users"
import * as usersRepositories from "./user.repositories"
import { createUserInputType } from "./user.validation"

export const getAllUsers = () => {
    return usersRepositories.findAll()
}

export const getSingleUser = (id: number) => {
    return usersRepositories.findById(id)
}


export const createUsers = async (payload: createUserInputType) => {
    return usersRepositories.createUser(payload)
}

export const updateUser = async (id: number, payload: Partial<NewUser>) => {
    const existing = await usersRepositories.findById(id)
    if (!existing) {
        return {
            ok: false as const,
            reason: "NOT_FOUND" as const,
            error: "User Not Found"

        }
    }
    if (payload.email !== undefined) {
        const emailOnwer = await usersRepositories.findByEmail(payload.email)

        if (emailOnwer && emailOnwer.id !== id) {
            return {
                ok: false as const,
                reason: "EMAIL_TAKEN" as const,
                error: "User Already in use"
            }
        }
    }
    const updated = await usersRepositories.update(id, payload)

    if (!updated) {
        return {
            ok: false as const,
            reason: "Not Found" as const,
            error: "User Not Found!"
        }
    }
    return { ok: true as const, data: updateUser }
}


export const removeUser = (id: number) => {
    const existing = usersRepositories.remove(id);

    if (!existing) {
        return {
            ok: false as const,
            reason: "USER_NOT_FOUND" as const,
            error: "User Not Found!"
        };
    }

    return {
        ok: true as const,
        message: "User Deleted Successfully!"
    };
};