// utils/responseHandler.ts
import { Response } from "express";

interface IApiResponse<T = any> {
  status: number;
  success: boolean;
  message: string;
  data?: T | null;
  error?: any;
}

export const sendResponse = <T>(
  res: Response,
  {
    status = 200,
    success = true,
    message = "",
    data = null,
    error = null,
  }: IApiResponse<T>
): Response => {
  return res.status(status).json({
    status,
    success,
    message,
    data,
    error,
  });
};
