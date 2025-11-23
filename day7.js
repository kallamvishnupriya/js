//while loop
attempt=1
while(attempt>0){
    console.log("hello",attempt);
    attempt+=1
    if(attempt==8) break
}

//for loop
for(let i=0;i<5;i++){
    if(i==4) continue
    console.log("eating bonda")
}

//do while loop
attempt=1
do{
    console.log("exam attempt",attempt)
    attempt+=1
    if(attempt==6) break
}while(attempt>0)


//Assignment
let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log(sum);


let num = 1;
let result = "";
while (num < 5) {
  result += num + " ";
  num++;
}
console.log(result);


let x = 5;
do {
  console.log(x);
  x++;
} while (x < 5);


for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i);
}


for (let i = 1; i <= 5; i++) {
  if (i === 4) break;
  console.log(i);
}


let colors = ["red", "green", "blue"];
for (let color of colors) {
  console.log(color.toUpperCase());
}


let person = { name: "Alice", age: 25, city: "Delhi" };
for (let key in person) {
  console.log(key + ": " + person[key]);
}


for (let i = 5; i >= 1; i--) {
  console.log(i);
}


for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (j === 2) continue;
    console.log(i, j);
  }
}


let arr = [10, 20, 30];
let i = arr.length - 1;
while (i >= 0) {
  console.log(arr[i]);
  i--;
}




// //Problem solving
// let num=3;
// let is_prime=true;
// if(num<=1) is_prime=false;
// for(let i=2;i<num;i++){
//   if(num%i===0){
//     is_prime=false;
//     break
//   }
// }
// if (is_prime){
//      console.log("is a prime number")
// }else{
//   console.log("not")
// }


// //palindrome-number
// let n1=121;
// let temp1=n1;
// let reve=0;
// while(temp1>0){
//   let r=temp1%10;
//   reve=reve*10+r;
//   temp1=parseInt(temp1/10);
// }
// if(rev==temp1){
//   console.log("yes")
// }
// else{
//   console.log("no")
// }

// //palindrome-string
// let n="madam"
// let rev=""
// for(let i=n.length-1;i>=0;i++){
//   rev+=n[i];
// }
// if(rev===n){
//   console.log("yes")
// }else{
//   console.log("no")
// }

// //armgstrong number
// let n=153;
// let temp=n;
// sum=0
// while(temp>0){
//   let r=temp%10;
//   sum+=r*r*r;
//   temp=parseInt(temp/10);
// }
// if(sum===n){
//   console.log("yes")
// }else{console.log("no")}

// //factorial
// let n=5;
// let fact=1
// for(let i=1;i<=n;i++){
//   fact*=i;
// }
// console.log("factorial is:",fact)

// //swap 2 numbers
// let a=10,b=20;
// [a,b]=[b,a];
// console.log(a,b)

// //fibanacci series
// let n=7;
// let a=0;
// let b=1;
// console.log(a);
// console.log(b);
// for(let i=2;i<n;i++){
//   let c=a+b;
//   console.log(c);
//   a=b;
//   b=c;
// }

// //array-largest,smallest
// arr=[13,23,64,8]
// arr.sort((a,b)=>a-b);
// console.log(arr)
// console.log("Smallest:", arr[0]);
// console.log("2nd Smallest:", arr[1]);
// console.log("3rd Smallest:", arr[2]);
// console.log("Largest:", arr[arr.length - 1]);
// console.log("2nd Largest:", arr[arr.length - 2]);
// console.log("3rd Largest:", arr[arr.length - 3]);


// //anagram
// let str1 = "listen";
// let str2 = "silent";
// let isAnagram =
//   str1.split("").sort().join("") === str2.split("").sort().join("");
// console.log(isAnagram ? "Anagram" : "Not Anagram");


