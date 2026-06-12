// Question 1: Grading System

let marks = 85;

if (marks >= 90 && marks <= 100) {
    console.log("Grade: A+");
} else if (marks >= 80) {
    console.log("Grade: A");
} else if (marks >= 70) {
    console.log("Grade: B");
} else if (marks >= 60) {
    console.log("Grade: C");
} else if (marks >= 50) {
    console.log("Grade: D");
} else {
    console.log("Fail");
}


// Question 2: Even or Odd Number Checker

let number = 17;

if (number % 2 === 0) {
    console.log(number + " is Even");
} else {
    console.log(number + " is Odd");
}


// Question 3: Multiplication Table

let tableNumber = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${tableNumber} x ${i} = ${tableNumber * i}`);
}


// Question 4: Sum of Natural Numbers

let N = 10;
let sum = 0;

for (let i = 1; i <= N; i++) {
    sum += i;
}

console.log("Sum of first " + N + " natural numbers = " + sum);


// Question 5: Largest of Three Numbers

let num1 = 45;
let num2 = 78;
let num3 = 32;

if (num1 >= num2 && num1 >= num3) {
    console.log("Largest Number = " + num1);
} else if (num2 >= num1 && num2 >= num3) {
    console.log("Largest Number = " + num2);
} else {
    console.log("Largest Number = " + num3);
}
alert("JavaScript is working!");
