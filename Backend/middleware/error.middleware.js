import { ApiError } from "../utils/ApiError";

export const notFound = (req, res, next) => {
    next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`))
};

export const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal server Error";

    if(err.name ==="CastError"){
        statusCode = 400;
        message = `Invalid ${err.path}: ${err.value}`;
    }

    if(err.code === 11000){
        statusCode = 409;
        const field = Object.keys(err.keyValue || {}) [0] || "field";
        message = `A record with that ${field} already exists`;
    }
}