import studentRepository from './student.repository.js';
import { ApiError } from '../../utils/ApiError.js';

class StudentService {
    async createStudent(studentData) {
        return await studentRepository.create(studentData);
    }

    async getAllStudents() {
        return await studentRepository.findAll();
    }

    async getStudentById(id) {
        const student = await studentRepository.findById(id);
        if (!student) {
            throw new ApiError(404, 'Student not found');
        }
        return student;
    }

    async updateStudent(id, updateData) {
        const student = await studentRepository.updateById(id, updateData);
        if (!student) {
            throw new ApiError(404, 'Student not found');
        }
        return student;
    }

    async deleteStudent(id) {
        const student = await studentRepository.deleteById(id);
        if (!student) {
            throw new ApiError(404, 'Student not found');
        }
        return { message: 'Student deleted successfully' };
    }
}

export default new StudentService();