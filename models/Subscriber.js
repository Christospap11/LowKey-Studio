import mongoose from 'mongoose'

const subscriberSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
        },
        source: {
            type: String,
            enum: ['portfolio', 'footer', 'other'],
            default: 'portfolio',
        },
        active: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
)

const Subscriber = mongoose.model('Subscriber', subscriberSchema)

export default Subscriber
