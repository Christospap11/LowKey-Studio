import { Router } from 'express'
import Subscriber from '../models/Subscriber.js'
import validate from '../middleware/validate.js'

const router = Router()

// POST /api/subscribers — Subscribe an email
router.post(
    '/',
    validate(['email']),
    async (req, res, next) => {
        try {
            const { email, source = 'portfolio' } = req.body

            // Reactivate if previously unsubscribed
            const existing = await Subscriber.findOne({ email })
            if (existing) {
                if (existing.active) {
                    return res.status(200).json({
                        success: true,
                        message: 'You are already subscribed.',
                    })
                }
                existing.active = true
                await existing.save()
                return res.status(200).json({
                    success: true,
                    message: 'You have been resubscribed successfully.',
                })
            }

            await Subscriber.create({ email, source })

            res.status(201).json({
                success: true,
                message: 'Subscribed successfully. We will notify you when the portfolio goes live.',
            })
        } catch (err) {
            next(err)
        }
    }
)

// GET /api/subscribers — List all subscribers
router.get('/', async (req, res, next) => {
    try {
        const { active, page = 1, limit = 50 } = req.query

        const filter = {}
        if (active !== undefined) filter.active = active === 'true'

        const skip = (Number(page) - 1) * Number(limit)

        const [subscribers, total] = await Promise.all([
            Subscriber.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit)),
            Subscriber.countDocuments(filter),
        ])

        res.json({
            success: true,
            data: subscribers,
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

// DELETE /api/subscribers/:id — Unsubscribe (soft delete)
router.delete('/:id', async (req, res, next) => {
    try {
        const subscriber = await Subscriber.findByIdAndUpdate(
            req.params.id,
            { active: false },
            { new: true }
        )

        if (!subscriber) {
            return res.status(404).json({ success: false, error: 'Subscriber not found' })
        }

        res.json({ success: true, message: 'Unsubscribed successfully' })
    } catch (err) {
        next(err)
    }
})

export default router
