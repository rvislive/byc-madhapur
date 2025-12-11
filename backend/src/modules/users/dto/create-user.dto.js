export class CreateUserDto {
    constructor(data) {
        this.firstName = data.firstName;
        this.lastName = data.lastName;
        this.email = data.email;
        this.password = data.password;
        this.role = data.role;
        this.designation = data.designation;
        this.company = data.company;
        this.inMateDesignation = data.inMateDesignation;
        this.phoneNumber = data.phoneNumber;
        this.parentNumber = data.parentNumber;
        this.paramentAdress = data.paramentAdress;
        this.dateOfBirth = data.dateOfBirth;
    }

    static validate(data) {
        const errors = [];
        if (!data.firstName) {
            errors.push('firstName is required');
        }
        if (!data.lastName) {
            errors.push('lastName is required');
        }
        if (!data.email) {
            errors.push('email is required');
        }
        if (!data.password) {
            errors.push('password is required');
        }
        if (!data.role) {
            errors.push('role is required');
        }
        if (!data.phoneNumber) {
            errors.push('phoneNumber is required');
        }
        return errors;
    }
}