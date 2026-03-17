import { Router } from 'express'
import Contact from '../models/Contact.js'
import validate from '../middleware/validate.js'

const router = Router()

// POST /api/contact — Submit a contact message
router.post(
    '/',
    validate(['name', 'email', 'subject', 'message']),
    async (req, res, next) => {
        try {
            const { name, email, subject, message } = req.body

            const contact = await Contact.create({ name, email, subject, message })

            res.status(201).json({
                success: true,
                message: 'Message received. We will get back to you soon.',
                data: { id: contact._id, createdAt: contact.createdAt },
            })
        } catch (err) {
            next(err)
        }
    }
)

// GET /api/contact — List all contact messages
router.get('/', async (req, res, next) => {
    try {
        const { read, page = 1, limit = 20 } = req.query

        const filter = {}
        if (read !== undefined) filter.read = read === 'true'

        const skip = (Number(page) - 1) * Number(limit)

        const [messages, total] = await Promise.all([
            Contact.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit)),
            Contact.countDocuments(filter),
        ])

        res.json({
            success: true,
            data: messages,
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

// PATCH /api/contact/:id/read — Mark a message as read
router.patch('/:id/read', async (req, res, next) => {
    try {
        const message = await Contact.findByIdAndUpdate(
            req.params.id,
            { read: true },
            { new: true }
        )

        if (!message) {
            return res.status(404).json({ success: false, error: 'Message not found' })
        }

        res.json({ success: true, message: 'Message marked as read', data: message })
    } catch (err) {
        next(err)
    }
})

// DELETE /api/contact/:id — Delete a contact message
router.delete('/:id', async (req, res, next) => {
    try {
        const message = await Contact.findByIdAndDelete(req.params.id)

        if (!message) {
            return res.status(404).json({ success: false, error: 'Message not found' })
        }

        res.json({ success: true, message: 'Message deleted successfully' })
    } catch (err) {
        next(err)
    }
})

export default router
