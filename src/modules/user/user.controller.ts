import { Request, Response } from "express";
import { UserModel } from "./user.model";
import { sendResponse } from "../../utils/responseHandler";

// GET all users
export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await UserModel.find().select("-password");
    return sendResponse(res, {
      status: 200,
      success: true,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error: any) {
    return sendResponse(res, {
      status: 500,
      success: false,
      message: "Failed to fetch users",
      error: error.message,
    });
  }
};

// GET user by ID
export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await UserModel.findById(req.params.id).select("-password");
    if (!user) {
      return sendResponse(res, {
        status: 404,
        success: false,
        message: "User not found",
      });
    }
    return sendResponse(res, {
      status: 200,
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error: any) {
    return sendResponse(res, {
      status: 500,
      success: false,
      message: "Failed to fetch user",
      error: error.message,
    });
  }
};

// UPDATE user
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { username, email, phone, isActive } = req.body;
    const user = await UserModel.findByIdAndUpdate(
      req.params.id,
      { username, email, phone, isActive },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return sendResponse(res, {
        status: 404,
        success: false,
        message: "User not found",
      });
    }

    return sendResponse(res, {
      status: 200,
      success: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error: any) {
    return sendResponse(res, {
      status: 500,
      success: false,
      message: "Failed to update user",
      error: error.message,
    });
  }
};
