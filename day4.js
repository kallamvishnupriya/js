// var a = 10;
// // let b = 20;
// // const c = 30;
// console.log(a, b, c);

// var x = 5;
// var x = 10;
// console.log(x);

// let y = 5;
// y = 10;
// console.log(y);

// const z = 5;
// z = 10;
// console.log(z);//error const cant reassign


// {
//   var a = 1;
//   let b = 2;
//   const c = 3;
// }
// console.log(a);//var having functional scope
// console.log(b);//let having only blocked scope
// console.log(c);//const also having blocked scope


// for (var i = 0; i < 3; i++) {}//var having global /functional scope
// console.log(i);


// for (let j = 0; j < 3; j++) {}
// console.log(j);// error here because let having blocked scope


// console.log(a);
// var a = 10;


// const person = { name: "Noor" };
// person.name = "Jahan";
// console.log(person.name);


// console.log(5 + "5");
// console.log("5" - 2);  // “5” - 2  ⇒ 5 - 2
// console.log(5 == "5");//only checks value not datatype
// console.log(5 === "5");//checks datatype also
// console.log(null == undefined);//both are same in loose equality
// console.log(null === undefined);//it checks the datatype where null type is object and undefined type is undefined
// console.log(true && false);//false
// console.log(true || false);//true
// console.log(5 > 3 ? "Yes" : "No");//yes
// let a = null ?? "Default";
// console.log(a);//default
// // let b = 0 ?? 5;//0
// console.log(a);
// console.log(5 & 3);  
// console.log(5 | 3);
// let x = 5;
// x += 3;
// console.log(x);



// var a=10;
// let b=20;
// const c=30;
// function scope(){
//     var d=40;
//     let e=50;
//     const f=60;
// }
// scope()
// console.log(a);
// console.log(b);
// console.log(c);



// age = prompt("enter:");
// console.log(typeof(age));
// if (age>18){
//     console.log("you are eligible to vote");
// }
// else{
//     console.log("not eloigible");
// }