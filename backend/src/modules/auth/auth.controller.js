import { asyncHandler } from '../../utils/asyncHandler.js';
import { ApiResponse } from '../../utils/ApiResponse.js';
import { ApiError } from '../../utils/ApiError.js';
import authService from './auth.service.js';
import { UserDto } from '../users/dto/user.dto.js';

class AuthController {
    verifyEmail = asyncHandler(async (req, res) => {
        const { token } = req.params;
        await authService.verifyEmail(token);
        res.status(200).json(new ApiResponse(200, null, 'Email verified successfully'));
    });

    resendVerificationEmail = asyncHandler(async (req, res) => {
        const { email } = req.body;
        await authService.resendVerificationEmail(email);
        res.status(200).json(new ApiResponse(200, null, 'Verification email sent successfully'));
    });
}

export default new AuthController();