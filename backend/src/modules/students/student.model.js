import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            trim: true,
        },
        lastName: {
            type: String,
            required: false,
            trim: true,
        },
        email: {
            type: String,
            required: false,
            trim: true,
        },
        phoneNumber: {
            type: String,
            required: true,
            trim: true,
        },
        whatsAppNumber: {
            type: String,
            required: false,
            trim: true,
        },
        address: {
            type: String,
            required: false,
            trim: true,
        },
        company: {
            type: String,
            required: false,
            trim: true,
        },
        designation: {
            type: String,
            required: false,
            trim: true,
        },
        status: {
            type: String,
            enum: ['NEW', 'PAID', 'UN_PAID', 'IN_DYS', 'WELLWISHER', 'LEFT', 'SHIFTED'],
            default: 'NEW',
        },
        connectedThrough: {
            type: String,
            enum: ['Hostel Registration', 'Durga Temple', 'Friend', 'Internet', 'Other'],
            required: false,
        },
        comments: [{
            lastTimeCalled: { type: Date },
            comment: { type: String },
            nextFollowUpDate: { type: Date },
            calledBy: { type: String },
            createdAt: { type: Date, default: Date.now },
        }],
    },
    {
        timestamps: true,
    }
);

const Student = mongoose.model('Student', studentSchema);

export default Student;