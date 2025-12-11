import studentService from './student.service.js';
import { CreateStudentDto, UpdateStudentDto, StudentDto } from './dto/index.js';

import { asyncHandler } from '../../utils/asyncHandler.js';
import { ApiResponse } from '../../utils/ApiResponse.js';
import { ApiError } from '../../utils/ApiError.js';

class StudentController {
    createStudent = asyncHandler(async (req, res) => {
        const errors = CreateStudentDto.validate(req.body);
        if (errors.length > 0) {
            throw new ApiError(400, 'Validation failed', errors);
        }
        const createStudentDto = new CreateStudentDto(req.body);
        const student = await studentService.createStudent(createStudentDto);
        res.status(201).json(new ApiResponse(201, new StudentDto(student), 'Student created successfully'));
    });

    getAllStudents = asyncHandler(async (req, res) => {
        const students = await studentService.getAllStudents();
        res.status(200).json(new ApiResponse(200, students.map(student => new StudentDto(student)), 'Students fetched successfully'));
    });

    getStudentById = asyncHandler(async (req, res) => {
        const student = await studentService.getStudentById(req.params.id);
        res.status(200).json(new ApiResponse(200, new StudentDto(student), 'Student fetched successfully'));
    });

    updateStudent = asyncHandler(async (req, res) => {
        const updateStudentDto = new UpdateStudentDto(req.body);
        const student = await studentService.updateStudent(req.params.id, updateStudentDto);
        res.status(200).json(new ApiResponse(200, new StudentDto(student), 'Student updated successfully'));
    });

    deleteStudent = asyncHandler(async (req, res) => {
        const result = await studentService.deleteStudent(req.params.id);
        res.status(200).json(new ApiResponse(200, result, 'Student deleted successfully'));
    });
}

export default new StudentController();