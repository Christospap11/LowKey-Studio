import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'

import bookingsRouter from './routes/bookings.js'
import contactRouter from './routes/contact.js'
import subscribersRouter from './routes/subscribers.js'
import errorHandler from './middleware/errorHandler.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000
const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
    console.error('FATAL: MONGODB_URI is not defined in .env')
    process.exit(1)
}

// ---- Middleware ----
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type'],
}))
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: false }))

// ---- Request logger ----
app.use((req, _res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
    next()
})

// ---- Routes ----
app.get('/api/health', (_req, res) => {
    res.json({
        success: true,
        status: 'OK',
        timestamp: new Date().toISOString(),
        db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    })
})

app.use('/api/bookings', bookingsRouter)
app.use('/api/contact', contactRouter)
app.use('/api/subscribers', subscribersRouter)

// ---- 404 handler ----
app.use((_req, res) => {
    res.status(404).json({ success: false, error: 'Route not found' })
})

// ---- Global error handler ----
app.use(errorHandler)

// ---- Database + Server startup ----
const start = async () => {
    try {
        await mongoose.connect(MONGODB_URI)
        console.log('✅ Connected to MongoDB')

        app.listen(PORT, () => {
            console.log(`🚀 Backend running at http://localhost:${PORT}`)
            console.log(`   Health:      GET  /api/health`)
            console.log(`   Bookings:    POST /api/bookings`)
            console.log(`   Contact:     POST /api/contact`)
            console.log(`   Subscribers: POST /api/subscribers`)
        })
    } catch (err) {
        console.error('❌ Failed to connect to MongoDB:', err.message)
        process.exit(1)
    }
}

start()
