import User from './user.model.js';

class UserRepository {
    async create(userData) {
        return await User.create(userData);
    }

    async findByEmail(email) {
        return await User.findOne({ email });
    }

    async findById(id) {
        return await User.findById(id);
    }

    async findAll() {
        return await User.find();
    }

    async updateById(id, updateData) {
        return await User.findByIdAndUpdate(id, updateData, { new: true });
    }

    async deleteById(id) {
        return await User.findByIdAndDelete(id);
    }
}

export default new UserRepository();