//cityname
var city = prompt("Enter your city name:");
if (city == "karachi") {
    alert("Welcome to city of lights");
}

//gender
var gender = prompt("Enter your gender (male/female):");
if (gender== "male") {
    alert("Good Morning Sir.");
} else if (gender == "female") {
    alert("Good Morning Ma’am.");
} else {
    alert("Invalid gender input.");
}

//traffic signal
var color = prompt("Enter traffic signal color (Red/Yellow/Green):");
if (color == "red") {
    alert("Must Stop");
} else if (color == "yellow") {
    alert("Ready to move");
} else if (color == "green") {
    alert("Move now");
} else {
    alert("Invalid color");
}

//fuel
var fuel = (prompt("Enter remaining fuel in litres:"));
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

//alert displayed a
var a = 4;
if (++a === 5){
    alert("given condition for variable a is true");
}
//b
var b = 82;
if (b++ === 83){
    alert("given condition for variable b is true");
}
//c
var c = 12;
if (c++ === 13){
    alert("condition 1 is true");
}
if (c === 13){
    alert("condition 2 is true");
}
if (++c < 14){
    alert("condition 3 is true");
}
if (c === 14){
    alert("condition 4 is true");
}

//d
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
    alert("The cost equals");
}

// e
if (true){
    alert("True");
}
if (false){
    alert("False");
}

// f
if ("car" < "cat") {
    alert("car is smaller than cat");
}

//marks and grade
var sub1 = +prompt("Enter marks obtained in Subject 1:");
var sub2 = +prompt("Enter marks obtained in Subject 2:");
var sub3 = +prompt("Enter marks obtained in Subject 3:");

var totalMarks = +prompt("Enter Total Marks (e.g., 300):");

var obtained = sub1 + sub2 + sub3;
var percentage = (obtained / totalMarks) * 100;

var grade;
var remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} 
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h1>Marks Sheet</h1>");
document.write("<br>Total marks : " + totalMarks);
document.write("<br>Marks obtained : " + obtained);
document.write("<br>Percentage : " + percentage.toFixed(0) + "%");
document.write("<br>Grade : " + grade);
document.write("<br>Remarks : " + remarks);

//guess game
var secret = 7; 
var guess = +prompt("Guess the secret number (1-10):");

if (guess === secret) {
    alert("Bingo! Correct answer");
} else if (guess + 1 === secret) {
    alert("Close enough to the correct answer");
} else {
    alert("Try again!");
}

//divisible by 3
var number = +prompt("Enter a number:");
if (number % 3 === 0) {
    alert("The number is divisible by 3");
} else {
    alert("The number is not divisible by 3");
}

//even or odd
var num = +prompt("Enter a number:");
if (num % 2 === 0) {
    alert("The number is Even");
} else {
    alert("The number is Odd");
}

//temprature message
var T = +prompt("Enter the temperature:");

if (T > 40) {
    alert("It is too hot outside.");
} else if (T > 30) {
    alert("The Weather today is Normal.");
} else if (T > 20) {
    alert("Today’s Weather is cool.");
} else if (T > 10) {
    alert("OMG! Today’s weather is so Cool.");
} else {
    alert("It’s freezing!");
}

//simple calculator
var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");
var op = prompt("Enter operation (+, -, *, /, %):");
var result;

if (op === "+") {
    result = num1 + num2;
} else if (op === "-") {
    result = num1 - num2;
} else if (op === "*") {
    result = num1 * num2;
} else if (op === "/") {
    result = num1 / num2;
} else if (op === "%") {
    result = num1 % num2;
} else {
    alert("Invalid operation");
}

if (result !== undefined) {
    alert("Result: " + result);
}
