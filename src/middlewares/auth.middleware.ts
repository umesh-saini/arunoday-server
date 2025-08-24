import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { sendResponse } from "../utils/responseHandler";
import { UserModel } from "../modules/user/user.model";

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

export interface AuthRequest extends Request {
  user?: any; // will hold logged-in user info
}

// 🔹 Verify token & attach user
export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return sendResponse(res, {
        status: 401,
        success: false,
        message: "No token provided",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    const user = await UserModel.findById(decoded.id).select("-password");
    if (!user) {
      return sendResponse(res, {
        status: 401,
        success: false,
        message: "Invalid token, user not found",
      });
    }

    req.user = user;
    next();
  } catch (error: any) {
    return sendResponse(res, {
      status: 401,
      success: false,
      message: "Unauthorized",
      error: error.message,
    });
  }
};

// 🔹 Check for Admin Role
export const adminMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (!req.user) {
    return sendResponse(res, {
      status: 401,
      success: false,
      message: "Unauthorized",
    });
  }

  if (req.user.role !== "admin") {
    return sendResponse(res, {
      status: 403,
      success: false,
      message: "Access denied: Admins only",
    });
  }

  next();
};
