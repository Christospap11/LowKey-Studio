import mongoose from 'mongoose'

const errorHandler = (err, req, res, next) => {
    console.error(`[${new Date().toISOString()}] ERROR: ${err.message}`)
    if (err.stack) console.error(err.stack)

    // Mongoose validation error
    if (err instanceof mongoose.Error.ValidationError) {
        const messages = Object.values(err.errors).map(e => e.message)
        return res.status(400).json({
            success: false,
            error: 'Validation failed',
            details: messages,
        })
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0]
        return res.status(409).json({
            success: false,
            error: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`,
        })
    }

    // Mongoose cast error (invalid ObjectId)
    if (err instanceof mongoose.Error.CastError) {
        return res.status(400).json({
            success: false,
            error: 'Invalid ID format',
        })
    }

    // Custom app errors
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            success: false,
            error: err.message,
        })
    }

    // Fallback
    res.status(500).json({
        success: false,
        error: 'Internal server error',
    })
}

export default errorHandler
