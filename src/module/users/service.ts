import { usersTable } from "../../db/schema/users"
import * as usersRepositories from "./repositories"

export const getAllUsers = () => {
    return usersRepositories.findAll()
}

export const getSingleUser = (id: number) => {
    return usersRepositories.findById(id)
}

export type NewUser = typeof usersTable.$inferInsert

export const createUsers = async (payload: NewUser) => {
    return usersRepositories.createUser(payload)
}

export const updateUser = (id: number, payload: Partial<NewUser>) => {
    return usersRepositories.update(id, payload)
}


export const removeUser = (id: number) => {
    return usersRepositories.remove(id)
}
