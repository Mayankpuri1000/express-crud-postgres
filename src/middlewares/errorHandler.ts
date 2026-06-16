// Centralized error handling middleware
import { Request, Response, NextFunction } from "express";

const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ status: 500, 
        message: "Something went wrong!", 
        error: err.message });
};

export default errorHandler;