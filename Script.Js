// Task 1 — Basic Function

function welcomeUser(name) {
    console.log("Welcome " + name);
}

welcomeUser("Rojaswini")

// Task 2 — Parameter + Return


function squareNumber(num) {
    return num * num;
}

console.log(squareNumber(5));


// Task 3 — Object Function

const employee = {
    name: "Pavan",
    salary: 50000,

    employeeBonus: function(bonus) {
        console.log(this.name);
        console.log(this.salary + bonus);
    }
};

employee.employeeBonus(5000);


// Task 4 — Scope Checking


function checkScope() {

    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a); // Works

    // console.log(b); ❌ Error
    // console.log(c); ❌ Error
}

checkScope();


// Task 5 — Arrow Function


const add = (a, b) => {
    console.log(a + b);
};

add(5, 3);


// Task 6 — Callback Function


function multiply(a, b) {
    return a * b;
}

function calculator(callback, x, y) {
    console.log(callback(x, y));
}

calculator(multiply, 5, 2);


// Task 7 — Generator Function


function* offers() {
    yield "50% OFF";
    yield "Free Delivery";
    yield "Cashback";
}

const data = offers();

console.log(data.next().value);
console.log(data.next().value);
console.log(data.next().value);


// Task 8 — Default Parameter


function student(name, course = "JavaScript") {
    console.log(name);
    console.log(course);
}

student("Roja");
student("Pavan", "React");


// Task 9 — Currying


function multi(a) {
    return function(b) {
        return function(c) {
            return a * b * c;
        };
    };
}

console.log(multi(2)(3)(4));


// Task 10 — Spread Operator


const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const mergedArray = [...arr1, ...arr2];

console.log(mergedArray);


// Task 11 — Object Spread


const obj1 = { name: "Roja" };
const obj2 = { role: "Developer" };

const mergedObject = { ...obj1, ...obj2 };

console.log(mergedObject);


// Task 12 — Rest Operator


function numbers(...num) {

    console.log(num);

    let sum = 0;

    for (let i of num) {
        sum += i;
    }

    console.log(sum);
}

numbers(1, 2, 3, 4);


// Mini Challenge 
// Student Management System


const students = [];

// Add Student
function addStudent(name, marks) {

    const student = {
        id: students.length + 1,
        name,
        marks
    };

    students.push(student);

    console.log("Student Added");
}

// Print Students
function printStudents() {
    console.log(students);
}

// Calculate Total Marks
function calculateMarks(...marks) {

    let total = 0;

    for (let mark of marks) {
        total += mark;
    }

    return total;
}

// Callback Function
function bonusMarks(total) {
    return total + 10;
}

function result(callback, total) {
    console.log("Final Marks:", callback(total));
}

// Add Students
addStudent("Roja", 80);
addStudent("Pavan", 90);

// Print Students
printStudents();

// Calculate Marks
let total = calculateMarks(50, 60, 70);

console.log("Total:", total);

// Bonus Marks using Callback
result(bonusMarks, total);

// Spread Operator
const newStudents = [
    ...students,
    { id: 3, name: "Lavanya", marks: 95 }
];

console.log(newStudents);