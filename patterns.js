// // loops
// for(let i=0;i<3;i++){ //rows
//     for (let j=4;j<6;j++){ //colmns
//         console.log(i,j)
//     }
// }


//patterns
// step1 - how many rows and how many columns
// step2 - first row lo enni columns unnai
// step3  - columns incre/decre
// step4 - first row lo enni spaces unnai
// step5 - spaces incre/decre 


// for(let i=0;i<3;i++){
//    stars=""
//    for(let j=0;j<1+i;j++){
//     stars+=" *"
//    }
//    console.log(stars)
// }


// for(let i=0;i<5;i++){
//     stars=""
//     for(let j=0;j<5-i;j++){
//         stars+=" *"
//     }
//     console.log(stars)
// }


//pyramid
// for (let i=0;i<5;i++){
//     stars=""
//     for (let k=0;k<4-i;k++){//for spaces
//         stars+=" "
//     }
//     for (let j=0;j<1+i;j++){//for stars
//        stars+=" *"
//     }
//     console.log(stars)//print spaces
// }

//reverse pyramid
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<0+i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<5-i;j++){
//         stars+=" *"
//     }
//     console.log(stars)
// }



// //diamond
// for (let i=0;i<5;i++){
//     stars=""
//     for (let k=0;k<4-i;k++){//for spaces (spaces  decreasing)
//         stars+=" "
//     }
//     for (let j=0;j<1+i;j++){//for stars (stars increasing)
//        stars+=" *"
//     }
//     console.log(stars)//print spaces
// }
// for(let i=1;i<5;i++){//starting from 1 to delete the middle row
//     stars=""
//     for(let k=0;k<0+i;k++){//increasing the spaces
//         stars+=" "
//     }
//     for(let j=0;j<5-i;j++){//decreasing the stars
//         stars+=" *"
//     }
//     console.log(stars)
// }


// //left traingle
// for (let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<4-i;k++){
//         stars+="  "
//     }
//     for(let j=0;j<1+i;j++){
//        stars+=" *"
//     }
//     console.log(stars)
// }


// //left reverse traingle
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<5-i;k++){
//         stars+="  "
//     }
//     for(let j=0;j<0+i;j++){
//       stars+=" *"
//     }
//     console.log(stars)
// }


// //rhombus pattern
// for(let i=0;i<5;i++){
//     stars=""
//     for (let k=0;k<0+i;k++){
//        stars+=" "
//     }
//     for(let j=0;j<5;j++){
//         stars+=" *"
//     }
//     console.log(stars)
// }


// //pyramid with even num
// for (let i=0;i<4;i++){
//     stars=""
//     for(let k=0;k<3-i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<1+i;j++){
//         stars+=" *"
//     }
//     console.log(stars)
// }
// for (let i=1;i<4;i++){
//     stars=""
//     for(let k=0;k<0+i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<4-i;j++){
//         stars+=" *"
//     }
//     console.log(stars)
// }



// //butterfly
// //upperleft
// for(let i=0;i<3;i++){
//     stars=""
//     for(let j=0;j<1+i;j++){
//            stars+=" *"
//     }
//     console.log(stars)
// }
// //lowerleft
// for(let i=1;i<3;i++){
//     stars=""
//     for(let j=0;j<3-i;j++){
//            stars+=" *"
//     }
//     console.log(stars)
// }
// //upperright
// for(let i=0;i<3;i++){
//     stars=""
//     for(let k=0;k<3-i;k++){
//           stars+="  "
//     }
//     for(let j=0;j<1+i;j++){
//            stars+=" *"
//     }
//     console.log(stars)
// }
// //lowerright
// for(let i=1;i<3;i++){
//     stars=""
//     for(let k=0;k<1+i;k++){
//           stars+="  "
//     }
//     for(let j=0;j<3-i;j++){
//            stars+=" *"
//     }
//     console.log(stars)
// }






// //right half pyramid
// for(let i=0;i<5;i++){
//     stars=""
//     for(let j=0;j<1+i;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }

// //left half pyramid
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<4-i;k++){
//         stars+="  "
//     }
//     for(let j=0;j<1+i;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }

// // full pyramid
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<4-i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<1+i;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }

// //inverted right half pyramid
// for(let i=0;i<5;i++){
//     stars=""
//     for(let j=0;j<5-i;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }

// //inverted left half pyramid
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<0+i;k++){
//         stars+="  "
//     }
//     for(let j=0;j<5-i;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }

// //inverted full pyramid
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<0+i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<5-i;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }

// // rhombus patterns
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<0+i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<5;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }

// //diamond pattern
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<4-i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<1+i;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }
// for(let i=1;i<5;i++){
//     stars=""
//     for(let k=0;k<0+i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<5-i;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }

// //hourglass patterns
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<0+i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<5-i;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }
// for(let i=1;i<5;i++){
//     stars=""
//     for(let k=0;k<4-i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<1+i;j++){
//          stars+=" *"
//     }
//     console.log(stars)
// }


// // //butterfly pattern
// let n = 4;  
// // Upper half
// for (let i = 1; i <= n; i++) {
//   let stars = "";
//   // left stars
//   for (let j = 1; j <= i; j++) {
//     stars += "*";
//   }
//   // spaces
//   for (let j = 1; j <= 2 * (n - i); j++) {
//     stars += " ";
//   }
//   // right stars
//   for (let j = 1; j <= i; j++) {
//     stars += "*";
//   }
//   console.log(stars);
// }
// // Lower half
// for (let i = n-1; i >= 1; i--) {
//   let stars = "";
//   // left stars
//   for (let j = 1; j <= i; j++) {
//     stars += "*";
//   }
//   // spaces
//   for (let j = 1; j <= 2 * (n - i); j++) {
//     stars += " ";
//   }
//   // right stars
//   for (let j = 1; j <= i; j++) {
//     stars += "*";
//   }
//   console.log(stars);
// }


//hallow square
// n=5
// for(let i=0;i<n;i++){
//     stars=""
//     for(let k=0;k<n;k++){
//         if (i==0||i==n-1||k==0||k==n-1){
//             stars+=" *"
//         }
//         else{
//             stars+="  "
//         }
//     }
//     console.log(stars)
// }

// //hallow rectangle
// n=3
// m=5
// for(i=0;i<n;i++){
//     stars=""
//     for(j=0;j<m;j++){
//         if(i==0||i==n-1||j==0||j==m-1){
//             stars+=" *"
//         }
//         else{
//             stars+="  "
//         }
//     }
//     console.log(stars)
// }

// //hallow  right angled reverse triangle
// n=5
// for(let i=0;i<n;i++){
//     stars=""
//     for(let j=0;j<n;j++){
//         if(i==0||i==j||j==n-1){
//             stars+=" *"
//         }else{
//             stars+="  "
//         }
//     }
//     console.log(stars)
// }

// //halow right angles traingle
// n=5
// for(let i=0;i<n;i++){
//     stars=""
//     for(let j=0;j<n;j++){
//         if(j==0||i==j||i==n-1){
//             stars+=" *"
//         }else{
//             stars+="  "
//         }
//     }
//     console.log(stars)
// }

// //hallow full pyramid
// let n = 5;
// for (let i = 0; i < n; i++) {
//     let stars = "";
//     for (let j = 0; j < n - i - 1; j++) {
//         stars += " ";
//     }
//     for (let k = 0; k < 2 * i + 1; k++) {
//         if (k == 0 || k == 2 * i || i == n - 1) {
//             stars += "*";
//         } else {
//             stars += " ";
//         }
//     }
//     console.log(stars);
// }

// // //hallow diamond
// for(let i=0;i<4;i++){
//     stars=""
//     for(let k=0;k<4-i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<1+i;j++){
//         if(j==0||j==1+i-1){
//         stars+=" *"
//         }else{
//             stars+="  "
//         }
//     }
//     console.log(stars)
// }
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<0+i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<5-i;j++){
//         if(j==0||j==5-i-1){
//         stars+=" *"
//         }else{
//             stars+="  "
//         }
//     }
//     console.log(stars)
// }


// //hallow hour glass pattern
// for(let i=0;i<5;i++){
//     stars=""
//     for(let k=0;k<0+i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<5-i;j++){
//         if(i==0||j==0||j==5-i-1){
//         stars+=" *"
//         }else{
//             stars+="  "
//         }
//     }
//     console.log(stars)
// }
// for(let i=1;i<5;i++){
//     stars=""
//     for(let k=0;k<4-i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<1+i;j++){
//         if(i==5-1||j==0||j==1+i-1){
//         stars+=" *"
//         }else{
//             stars+="  "
//         }
//     }
//     console.log(stars)
// }




// //patterns
// n=5
// for(let i=0;i<n;i++){
//     stars=""
//     for(let j=0;j<1+i;j++){
//         stars+=" *"
//     }
//     console.log(stars)
// }

// n=5
// for(let i=0;i<n;i++){
//     stars=""
//     for(let k=0;k<4-i;k++){
//         stars+="  "
//     }
//     for(let j=0;j<1+i;j++){
//         stars+=" *"
//     }
//     console.log(stars)
// }

// n=5
// for(let i=0;i<n;i++){
//     stars=""
//     for(let k=0;k<1+i;k++){
//         stars+="  "
//     }
//     for(let j=0;j<5-i;j++){
//         stars+=" *"
//     }
//     console.log(stars)
// }

// n=5
// for(let i=0;i<n;i++){
//     stars=""
//     for(let k=0;k<n;k++){
//         if(i==0||k==0||i==n-1||k==n-1){
//             stars+=" *"
//         }
//         else{
//             stars+="  "
//         }
//     }
//     console.log(stars)
// }


// let n = 5;
// for (let i = 0; i < n; i++) {
//     let stars = "";
//     for (let j = 0; j < n - i - 1; j++) {
//         stars += " ";
//     }
//     for (let k = 0; k < 2 * i + 1; k++) {
//         if (k == 0 || k == 2 * i || i == n - 1) {
//             stars += "*";
//         } else {
//             stars += " ";
//         }
//     }
//     console.log(stars);
// }



// for(let i=0;i<4;i++){
//     stars=""
//     for(let k=0;k<4-i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<1+i;j++){
//         if(j==0||j==1+i-1||i==4-1){
//         stars+=" *"
//         }else{
//             stars+="  "
//         }
//     }
//     console.log(stars)
// }




// for(let i=0;i<5;i++){
//     stars=""
//     for (let k=0;k<5-i;k++){
//         stars+=" "
//     }
//     for(let j=0;j<1+i;j++){
//         if(i==0||i==4||j==0||j==i){
//           stars+="* "  
//         }else{
//         stars+="  "
//         }
//     }
//     console.log(stars)
// }



for (let i=0;i<5;i++){
    stars=""
    for(let k=0;k<5-i;k++){
        stars+="  "
    }
    for(let j=0;j<1+i;j++){
        if (i==0||j==0||i==j||i==4) {
            stars += "* ";
        } else {
            stars += "  ";
        }
    }  
    console.log(stars)
}
for (let i=0;i<5;i++){
    stars=""
    for(let k=0;k<1+i;k++){
        stars+="  "
    }
    for(let j=0;j<5-i;j++){
        if (i==0||j==0||j==5-i-1) {
            stars += "* ";
        } else {
            stars += "  ";
        }
    }  
    console.log(stars)
}