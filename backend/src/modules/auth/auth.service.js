import mongoose from 'mongoose';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import User from '../users/user.model.js';
import { ApiError } from '../../utils/ApiError.js';
import generateToken from '../../utils/generateToken.js';

class AuthService {
    async register(userData) {
        const userExists = await User.findOne({ email: userData.email });
        if (userExists) {
            throw new ApiError(409, 'User with this email already exists');
        }

        const user = await User.create(userData);
        const emailVerificationToken = user.getEmailVerificationToken();
        await user.save({ validateBeforeSave: false });

        // TODO: Move transport to a separate config file
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const verificationUrl = `${process.env.BASE_URL}/api/auth/verify-email/${emailVerificationToken}`;

        await transporter.sendMail({
            from: process.env.FROM_EMAIL,
            to: user.email,
            subject: 'Email Verification',
            html: `Please verify your email by clicking this link: <a href="${verificationUrl}">${verificationUrl}</a>`,
        });

        const token = generateToken(null, user._id, user.role);
        return { user, token };
    }

    async login(email, password) {
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            if (!user.isEmailVerified) {
                throw new ApiError(403, 'Please verify your email before logging in');
            }
            const token = generateToken(null, user._id, user.role);
            return { user, token };
        } else {
            throw new ApiError(401, 'Invalid email or password');
        }
    }

    async verifyEmail(token) {
        const emailVerificationToken = crypto.createHash('sha256').update(token).digest('hex');
        const user = await User.findOne({
            emailVerificationToken,
            emailVerificationTokenExpires: { $gt: Date.now() },
        });

        if (!user) {
            throw new ApiError(400, 'Invalid or expired email verification token');
        }

        user.isEmailVerified = true;
        user.emailVerificationToken = undefined;
        user.emailVerificationTokenExpires = undefined;
        await user.save({ validateBeforeSave: false });
    }

async resendVerificationEmail(email) {
    const user = await User.findOne({ email });

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    if (user.isEmailVerified) {
        throw new ApiError(400, 'Email is already verified');
    }

    const emailVerificationToken = user.getEmailVerificationToken();
    await user.save({ validateBeforeSave: false });

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    const verificationUrl = `${process.env.BASE_URL}/api/auth/verify-email/${emailVerificationToken}`;

    await transporter.sendMail({
        from: process.env.FROM_EMAIL,
        to: user.email,
        subject: 'Email Verification',
        html: `Please verify your email by clicking this link: <a href="${verificationUrl}">${verificationUrl}</a>`,
    });
}
}

export default new AuthService();