class Employee {
    constructor(email, password) {
        this.email = email 
        this.password = password
    }

get password() {
    return `${this._password}Ashish`
}
set password(value) {
    this._password = value
}

get email() {
    return this._email.toUpperCase()
}
set email(value) {
    this._email = value

}

    show() {
        return ` Email is: ${this.email} and password is ${this.password}`
    }
}

let myEmp = new Employee("ashish@google.com", "2332")
console.log(myEmp.show());
console.log(myEmp.email);
console.log(myEmp.password);
