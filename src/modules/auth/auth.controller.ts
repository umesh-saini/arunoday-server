import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { UserModel } from "../user/user.model";
import { sendResponse } from "../../utils/responseHandler";

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

// SIGNUP
export const signup = async (req: Request, res: Response) => {
  try {
    const { username, email, password, phone } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return sendResponse(res, {
        status: 400,
        success: false,
        message: "Email already registered",
      });
    }

    const user = new UserModel({ username, email, password, phone });
    await user.save();

    return sendResponse(res, {
      status: 201,
      success: true,
      message: "User registered successfully",
      data: { id: user._id, username: user.username, email: user.email },
    });
  } catch (error: any) {
    return sendResponse(res, {
      status: 500,
      success: false,
      message: "Signup failed",
      error: error.message,
    });
  }
};

// LOGIN
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) {
      return sendResponse(res, {
        status: 404,
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return sendResponse(res, {
        status: 400,
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1d",
    });

    return sendResponse(res, {
      status: 200,
      success: true,
      message: "Login successful",
      data: {
        token,
        user: { id: user._id, username: user.username, email: user.email },
      },
    });
  } catch (error: any) {
    return sendResponse(res, {
      status: 500,
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
};
