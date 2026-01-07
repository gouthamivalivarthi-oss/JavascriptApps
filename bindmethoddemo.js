// bind method demo
const employeeinfo = {
    employeeid : 2001,
    employeename : "Alice Smith",
    employeedetails: function(){
        return this.employeeid + ": " + this.employeename;
    }
};
const employee = {
    employeeid : 3002,
    employeename : "Bob Johnson"
};
console.log(employeeinfo.employeedetails.bind(employee)());


