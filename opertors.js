// var a =10
// var b =20
// console.log(a-b);
// console.log(a+b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);
// a++
// console.log(a);
// b--
// console.log(b);
// console.log(a**4);

// var a=10
// var result = a+=5
// console.log(result);

// let a= 20
// let b= 10
// console.log(a==b);   //same//
// console.log(a===b);  //it also checks datatype//
// console.log(a!=b); //not equal//
// console.log(a<b);  //b greater than//
// console.log(a<=b);  //b greater than and or equal//
// console.log(a>b);   //a greater than//  
// console.log(a>=b);  //a greater than and pr equal//


//logical//

// var a = 10
// var b = 20
// console.log(a==10 && b==30);  //logical and//
// console.log(a==10 || b==30);  //logical or//
// console.log(!(a==10));        //logical not//

//ternary operator//
//syntax//
//condition ? "expression1" : "expression2"//

// let x = 10
// let y = x<0 ? "negative" : "positive"
// console.log(y);

// let a = 18
// let result = a>=18 ? "major" : "minor"
// console.log(result);

// let a = -1
// let b = a>0 ? "positive": a<0 ? "negative" : "zero"  //two conditions//
// console.log(b);

// let mark = 85
// let b = mark>=90 ? "A" : mark>80 ? "B" : mark>70 ? "C" : mark>60 ? "D" : mark>50 ? "E" : "fail"
// console.log(b);

let a = 10 
let b = 20
let c = 30
let largest = (a > b && a > c) ? a
             : (b > c) ? b 
             : c;
console.log("Largest:", largest);

// let a = 2
// let result = a==0 ? "zero" : a%2==0 ? "even" : "odd" 
// console.log(result);

// let ch = "1";

// let results = (ch >= "A" && ch <= "Z") 
//   ? "Upper Case" 
//   : (ch >= "a" && ch <= "z") 
//     ? "Lower Case" 
//     : "Digit";
// console.log(results);

