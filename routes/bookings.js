import { Router } from 'express'
import Booking from '../models/Booking.js'
import validate from '../middleware/validate.js'

const router = Router()

// POST /api/bookings — Create a new booking
router.post(
    '/',
    validate(['name', 'email', 'service', 'preferredDate', 'preferredTime']),
    async (req, res, next) => {
        try {
            const { name, email, service, preferredDate, preferredTime, notes } = req.body

            const booking = await Booking.create({
                name,
                email,
                service,
                preferredDate,
                preferredTime,
                notes,
            })

            res.status(201).json({
                success: true,
                message: 'Booking created successfully',
                data: booking,
            })
        } catch (err) {
            next(err)
        }
    }
)

// GET /api/bookings — List all bookings (with optional filters)
router.get('/', async (req, res, next) => {
    try {
        const { status, service, page = 1, limit = 20 } = req.query

        const filter = {}
        if (status) filter.status = status
        if (service) filter.service = service

        const skip = (Number(page) - 1) * Number(limit)

        const [bookings, total] = await Promise.all([
            Booking.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit)),
            Booking.countDocuments(filter),
        ])

        res.json({
            success: true,
            data: bookings,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                pages: Math.ceil(total / Number(limit)),
            },
        })
    } catch (err) {
        next(err)
    }
})

// GET /api/bookings/:id — Get a single booking
router.get('/:id', async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id)

        if (!booking) {
            return res.status(404).json({ success: false, error: 'Booking not found' })
        }

        res.json({ success: true, data: booking })
    } catch (err) {
        next(err)
    }
})

// PATCH /api/bookings/:id/status — Update booking status
router.patch('/:id/status', async (req, res, next) => {
    try {
        const { status } = req.body

        if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
            return res.status(400).json({
                success: false,
                error: 'Status must be one of: pending, confirmed, cancelled',
            })
        }

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        )

        if (!booking) {
            return res.status(404).json({ success: false, error: 'Booking not found' })
        }

        res.json({
            success: true,
            message: `Booking status updated to ${status}`,
            data: booking,
        })
    } catch (err) {
        next(err)
    }
})

// DELETE /api/bookings/:id — Delete a booking
router.delete('/:id', async (req, res, next) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id)

        if (!booking) {
            return res.status(404).json({ success: false, error: 'Booking not found' })
        }

        res.json({ success: true, message: 'Booking deleted successfully' })
    } catch (err) {
        next(err)
    }
})

export default router
