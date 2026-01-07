//call method
const studentinfo = {
    studentdeails: function (age , qualification) {
        return this.firstname + " " + this.lastname + ", Age: " + age + ", Qualification: " + qualification;
    }
};
const student = {
    firstname: "John",
    lastname: "Doe"
};
console.log(studentinfo.studentdeails.call(student, 25, "Bachelor's Degree"));
