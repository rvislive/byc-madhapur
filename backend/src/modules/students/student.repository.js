import Student from './student.model.js';

class StudentRepository {
    async create(studentData) {
        const student = new Student(studentData);
        return await student.save();
    }

    async findAll() {
        return await Student.find();
    }

    async findById(id) {
        return await Student.findById(id);
    }

    async updateById(id, updateData) {
        return await Student.findByIdAndUpdate(id, updateData, { new: true });
    }

    async deleteById(id) {
        return await Student.findByIdAndDelete(id);
    }
}

export default new StudentRepository();