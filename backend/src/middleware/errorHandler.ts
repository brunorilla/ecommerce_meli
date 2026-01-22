import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS, ERROR_MESSAGES } from "../config/constants";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export class BadRequestError extends AppError {
  constructor(message: string) {
    super(HTTP_STATUS.BAD_REQUEST, message);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(HTTP_STATUS.NOT_FOUND, message);
  }
}

interface ErrorResponse {
  success: false;
  error: {
    message: string;
    code: number;
  };
}

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (err instanceof AppError) {
    const response: ErrorResponse = {
      success: false,
      error: {
        message: err.message,
        code: err.statusCode,
      },
    };
    res.status(err.statusCode).json(response);
    return;
  }

  console.error("Error no manejado:", err);

  const response: ErrorResponse = {
    success: false,
    error: {
      message: ERROR_MESSAGES.INTERNAL_ERROR,
      code: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    },
  };
  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(response);
};

export const asyncHandler = <T>(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<T>
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
