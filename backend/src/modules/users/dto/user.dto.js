export class UserDto {
    constructor(user) {
        this.id = user._id;
        this.firstName = user.firstName;
        this.lastName = user.lastName;
        this.email = user.email;
        this.role = user.role;
        this.designation = user.designation;
        this.company = user.company;
        this.inMateDesignation = user.inMateDesignation;
        this.phoneNumber = user.phoneNumber;
        this.parentNumber = user.parentNumber;
        this.paramentAdress = user.paramentAdress;
        this.dateOfBirth = user.dateOfBirth;
        this.students = user.students;
        this.createdAt = user.createdAt;
        this.updatedAt = user.updatedAt;
    }
}