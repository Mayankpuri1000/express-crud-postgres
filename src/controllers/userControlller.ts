// Standardized Response Structure

import { createUserService, deleteUserService, getAllUsersService, getUserByIdService, updateUserService } from "../models/userModel.js";
import { Request, Response, NextFunction } from "express";

const handleResponse = (res: Response, status: number, message: string, data: unknown = null) => {
    res.status(status).json({
        status, 
        message, 
        data
    })
}

export const createUser = async(req: Request, res: Response, next: NextFunction) => {
    const {email, name} = req.body;
    try {
        const newUser = await createUserService(email, name);
        handleResponse(res, 201, "User created successfully", newUser)
    } catch (error) {
        next(error)
    }
}

export const getAllUsers = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await getAllUsersService();
        handleResponse(res, 200, "User fetched successfully", users)
    } catch (error) {
        next(error)
    }
}

export const getUserById = async(req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id);
    try {
        const user = await getUserByIdService(id);
        if(!user) return handleResponse(res, 404, "User not found");
        return handleResponse(res, 200, "User fetched successfully", user)
    } catch (error) {
        next(error)
    }
}

export const updateUser = async(req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id)
    const {email, name} = req.body;
    try {
        const user = await updateUserService(email, name, id)
        if (!user) return handleResponse(res, 404, "User not found");
        return handleResponse(res, 200, "User updated successfully", user);
    } catch (error) {
        next(error)
    }
}


export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const id = Number(req.params.id);
  try {
    const deletedUser = await deleteUserService(id);
    if (!deletedUser) return handleResponse(res, 404, "User not found");
    return handleResponse(res, 200, "User deleted successfully", deletedUser);
  } catch (error) {
    next(error);
  }
};

