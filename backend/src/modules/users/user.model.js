import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

// this is inmate data
const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            trim: true,
        },
        lastName: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['admin', 'employer'],
            required: true,
            default: 'employer',
        },
        designation: {
            type: String,
        },
        company: {
            type: String,
        },
        inMateDesignation: {
            type: String,
            enum: ['Mentor', 'PC', 'OC', 'RecentlyShifted'], 
            default: 'RecentlyShifted',
        },
        phoneNumber: {
            type: String,
            required: true,
            trim: true,
            unique: true,
        },
        parentNumber: {
            type: String,
            required: false,
            trim: true,
        },
        paramentAdress: {
            type: String,
            required: false,
            trim: true,
        },
        dateOfBirth: {
            type: Date,
            required: true,
        },
        students: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Student'
        }],
        isEmailVerified: {
            type: Boolean,
            default: false,
        },
        emailVerificationToken: {
            type: String,
        },
        emailVerificationTokenExpires: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

// Encrypt password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Method to generate email verification token
userSchema.methods.getEmailVerificationToken = function () {
    const verificationToken = crypto.randomBytes(20).toString('hex');

    this.emailVerificationToken = crypto
        .createHash('sha256')
        .update(verificationToken)
        .digest('hex');

    this.emailVerificationTokenExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

    return verificationToken;
};

const User = mongoose.model('User', userSchema);

export default User;