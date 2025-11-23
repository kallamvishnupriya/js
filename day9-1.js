// function addNumbers(a, b) {
//     return a + b;
// }
// console.log(addNumbers(5, 10));
// console.log(addNumbers(20, 30));



// const findMax = function (a, b, c) {
//     return Math.max(a, b, c);
// };
// console.log(findMax(3, 10, 6));



// const filterEven = (arr) => {
//     return arr.filter(num => num % 2 === 0);
// };
// console.log(filterEven([1,2,3,4,5,6,7,8]));



// const arr = [1,2,3,4,5,6,7,8];
// arr.forEach(function (num) {
//     if (num % 2 !== 0) {
//         console.log(num);
//     }
// });



// (function() {
//     console.log("Your Name: Priya");
//     console.log("Date:", new Date().toString());
// })();



// function operate(num, func) {
//     return func(num);
// }
// function square(n) {
//     return n * n;
// }
// console.log(operate(5, square)); // 25



// function* generateNumbers(limit) {
//     for (let i = 1; i <= limit; i++) {
//         yield i;
//     }
// }
// const gen = generateNumbers(5);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);



// function Student(name, age, grade) {
//     this.name = name;
//     this.age = age;
//     this.grade = grade;
// }
// const s1 = new Student("Rahul", 20, "A");
// const s2 = new Student("Priya", 19, "B");
// const s3 = new Student("Arjun", 21, "A");
// console.log(s1);
// console.log(s2);
// console.log(s3);





// var x=1;
// function foo(){
//     x=10
//     return;
//     function x(){}
// }
// foo();
// console.log(x);