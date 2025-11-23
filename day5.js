// function test() {
//   var x = 10;
//   if (true) {
//     var x = 20;
//     console.log(x);
//   }
//   console.log(x);
// }
// test();


// function example() {
//   let y = 5;
//   if (true) {
//     let y = 10;
//     console.log(y);
//   }
//   console.log(y);
// }
// example();


// function run() {
//   if (true) {
//     var a = 100;
//     let b = 200;
//     const c = 300;
//   }
//   console.log(a);
//   console.log(typeof b);
// }
// run();


// var x = 1;
// function outer() {
//   console.log(x);
//   var x = 2;
// }
// outer();


// let x = 10;
// {
//   let x = 20;
//   {
//     let x = 30;
//     console.log(x);
//   }
//   console.log(x);
// }
// console.log(x);


// {
//   var a = 1;
//   let b = 2;
//   const c = 3;
// }
// console.log(a);
// console.log(typeof b);
// console.log(typeof c);


// for (var i = 0; i < 3; i++) {}
// console.log(i);

// for (let j = 0; j < 3; j++) {}
// console.log(typeof j);


// function demo() {
//   console.log(a);
//   var a = 50;
//   console.log(a);
// }
// demo();


// function blockTest() {
//   const value = 5;
//   if (true) {
//     const value = 10;
//     console.log(value);
//   }
//   console.log(value);
// }
// blockTest();


// function testScope() {
//   if (true) {
//     var x = "var inside";
//     let y = "let inside";
//   }
//   console.log(x);
//   console.log(typeof y);
// }
// testScope();

// let a = 0;
// if (a) console.log("Truthy");
// else console.log("Falsy");


// let value = null ?? "default";
// console.log(value);

// let x;
// let y = x ?? 10;
// console.log(y);


// let name = "";
// console.log(name || "Guest");
// console.log(name ?? "Guest");



// let n = NaN;
// if (n) console.log("True");
// else console.log("False");


// let choice = 2;
// switch (choice) {
//   case 1:
//     console.log("One");
//   case 2:
//     console.log("Two");
//   case 3:
//     console.log("Three");
//     break;
//   default:
//     console.log("Other");
// }


// let userInput = undefined;
// let result = userInput ?? "No Value";
// console.log(result);


// let num = "5";
// if (num == 5) console.log("== works");
// if (num === 5) console.log("=== works");


// let test = 0 || "fallback";
// let check = 0 ?? "fallback";
// console.log(test, check);


// let score = null;
// if (score ?? 0 > 50) console.log("Passed");
// else console.log("Failed");




// let marks = 75;

// if (marks > 80) {
//   console.log("Grade A");
// } else if (marks >= 60 && marks <= 80) {
//   console.log("Grade B");
// } else if (marks >= 40 && marks < 60) {
//   console.log("Grade C");
// } else {
//   console.log("Fail");
// }



// let day = 3;

// switch (day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   case 4:
//     console.log("Thursday");
//     break;
//   case 5:
//     console.log("Friday");
//     break;
//   case 6:
//     console.log("Saturday");
//     break;
//   case 7:
//     console.log("Sunday");
//     break;
//   default:
//     console.log("Invalid day number");
// }



// let num1 = 10;
// let num2 = 5;
// let operator = "*";  // can be +, -, *, /

// switch (operator) {
//   case "+":
//     console.log("Addition:", num1 + num2);
//     break;
//   case "-":
//     console.log("Subtraction:", num1 - num2);
//     break;
//   case "*":
//     console.log("Multiplication:", num1 * num2);
//     break;
//   case "/":
//     console.log("Division:", num1 / num2);
//     break;
//   default:
//     console.log("Invalid operator");
// }




// let age = 25;

// if (age < 13) {
//   console.log("Child");
// } else if (age >= 13 && age <= 19) {
//   console.log("Teen");
// } else if (age >= 20 && age <= 59) {
//   console.log("Adult");
// } else {
//   console.log("Senior");
// }




// let color = "yellow";

// switch (color) {
//   case "red":
//     console.log("Stop");
//     break;
//   case "yellow":
//     console.log("Wait");
//     break;
//   case "green":
//     console.log("Go");
//     break;
//   default:
//     console.log("Invalid color");
// }



// // loops
// for(let i=0;i<3;i++){ //rows
//     for (let j=4;j<6;j++){ //colmns
//         console.log(i,j)
//     }
// }