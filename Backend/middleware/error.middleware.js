import { ApiError } from "../utils/ApiError.js";

export const notFound = (req, res, next) => {
    next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`))
};

export const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal server Error";

    //mongoose bad ObjectId
    if(err.name ==="CastError"){
        statusCode = 400;
        message = `Invalid ${err.path}: ${err.value}`;
    }

    //mongoose duplicate key error
    if(err.code === 11000){
        statusCode = 409;
        const field = Object.keys(err.keyValue || {}) [0] || "field";
        message = `A record with that ${field} already exists`;
    }

    //mongoose schema validation error
    if(err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors).map((e) => e.message).join(", ");
    }

    if(process.env.NODE_ENV === "development" && !err.isOperational) {
        statusCode = 500;
        message = "Internal server error";
        console.error(err);
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV !== "development" && statusCode === 500
            ? { stack: err.stack }
            :{}),
    });
};