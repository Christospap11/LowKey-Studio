import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            maxlength: [100, 'Name cannot exceed 100 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            trim: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
        },
        service: {
            type: String,
            required: [true, 'Service is required'],
            enum: {
                values: ['Producing', 'Recording', 'Mixing', 'Mastering', 'Full Production Package'],
                message: '{VALUE} is not a valid service',
            },
        },
        preferredDate: {
            type: Date,
            required: [true, 'Preferred date is required'],
        },
        preferredTime: {
            type: String,
            required: [true, 'Preferred time is required'],
            match: [/^([01]\d|2[0-3]):([0-5]\d)$/, 'Time must be in HH:MM format'],
        },
        notes: {
            type: String,
            trim: true,
            maxlength: [1000, 'Notes cannot exceed 1000 characters'],
        },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'cancelled'],
            default: 'pending',
        },
    },
    {
        timestamps: true,
    }
)

bookingSchema.index({ email: 1 })
bookingSchema.index({ status: 1 })
bookingSchema.index({ preferredDate: 1 })

const Booking = mongoose.model('Booking', bookingSchema)

export default Booking
