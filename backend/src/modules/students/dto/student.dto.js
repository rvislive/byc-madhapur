export class StudentDto {
    constructor(student) {
        this.id = student._id;
        this.firstName = student.firstName;
        this.lastName = student.lastName;
        this.email = student.email;
        this.phoneNumber = student.phoneNumber;
        this.whatsAppNumber = student.whatsAppNumber;
        this.address = student.address;
        this.company = student.company;
        this.designation = student.designation;
        this.status = student.status;
        this.connectedThrough = student.connectedThrough;
        this.comments = student.comments;
        this.createdAt = student.createdAt;
        this.updatedAt = student.updatedAt;
    }
}