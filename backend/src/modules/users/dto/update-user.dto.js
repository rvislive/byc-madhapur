export class UpdateUserDto {
    constructor(data) {
        this.firstName = data.firstName;
        this.lastName = data.lastName;
        this.email = data.email;
        this.role = data.role;
        this.designation = data.designation;
        this.company = data.company;
        this.inMateDesignation = data.inMateDesignation;
        this.phoneNumber = data.phoneNumber;
        this.parentNumber = data.parentNumber;
        this.paramentAdress = data.paramentAdress;
        this.dateOfBirth = data.dateOfBirth;
    }
}