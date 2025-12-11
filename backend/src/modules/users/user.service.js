import userRepository from './user.repository.js';
import generateToken from '../../utils/generateToken.js';
import { ApiError } from '../../utils/ApiError.js';

class UserService {
    async registerUser(userData) {
        const userExists = await userRepository.findByEmail(userData.email);
        if (userExists) {
            throw new ApiError(409, 'User with this email already exists');
        }

        const user = await userRepository.create(userData);
        const token = generateToken(null, user._id, user.role);

        return { user, token };
    }

    async loginUser(email, password) {
        const user = await userRepository.findByEmail(email);

        if (user && (await user.matchPassword(password))) {
            const token = generateToken(null, user._id, user.role);
            return { user, token };
        } else {
            throw new ApiError(401, 'Invalid email or password');
        }
    }

    async getAllUsers() {
        return await userRepository.findAll();
    }

    async getUserById(id) {
        const user = await userRepository.findById(id);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        return user;
    }

    async updateUser(id, updateData) {
        const user = await userRepository.updateById(id, updateData);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        return user;
    }

    async deleteUser(id) {
        const user = await userRepository.deleteById(id);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        return { message: 'User deleted successfully' };
    }
}

export default new UserService();