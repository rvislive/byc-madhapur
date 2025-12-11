import userService from './user.service.js';
import { CreateUserDto, UpdateUserDto, UserDto } from './dto/index.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { ApiResponse } from '../../utils/ApiResponse.js';
import { ApiError } from '../../utils/ApiError.js';

class UserController {
    registerUser = asyncHandler(async (req, res) => {
        const errors = CreateUserDto.validate(req.body);
        if (errors.length > 0) {
            throw new ApiError(400, 'Validation failed', errors);
        }
        const createUserDto = new CreateUserDto(req.body);
        const { user, token } = await userService.registerUser(createUserDto);
        res.status(201).json(new ApiResponse(201, { user: new UserDto(user), token }, 'User registered successfully'));
    });

    loginUser = asyncHandler(async (req, res) => {
        const { email, password } = req.body;
        const { user, token } = await userService.loginUser(email, password);
        res.status(200).json(new ApiResponse(200, { user: new UserDto(user), token }, 'User logged in successfully'));
    });

    getAllUsers = asyncHandler(async (req, res) => {
        const users = await userService.getAllUsers();
        res.status(200).json(new ApiResponse(200, users.map(user => new UserDto(user)), 'Users fetched successfully'));
    });

    getUserById = asyncHandler(async (req, res) => {
        const user = await userService.getUserById(req.params.id);
        res.status(200).json(new ApiResponse(200, new UserDto(user), 'User fetched successfully'));
    });

    updateUser = asyncHandler(async (req, res) => {
        const updateUserDto = new UpdateUserDto(req.body);
        const user = await userService.updateUser(req.params.id, updateUserDto);
        res.status(200).json(new ApiResponse(200, new UserDto(user), 'User updated successfully'));
    });

    deleteUser = asyncHandler(async (req, res) => {
        const result = await userService.deleteUser(req.params.id);
        res.status(200).json(new ApiResponse(200, result, 'User deleted successfully'));
    });
}

export default new UserController();