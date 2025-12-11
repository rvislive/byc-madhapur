export class UpdateStudentDto {
    constructor(data) {
        this.firstName = data.firstName;
        this.lastName = data.lastName;
        this.email = data.email;
        this.phoneNumber = data.phoneNumber;
        this.whatsAppNumber = data.whatsAppNumber;
        this.address = data.address;
        this.company = data.company;
        this.designation = data.designation;
        this.status = data.status;
        this.connectedThrough = data.connectedThrough;
        this.comments = data.comments;
    }
}