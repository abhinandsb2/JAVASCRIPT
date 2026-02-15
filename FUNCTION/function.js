//it is a block of code to perform a particular task
//it is reusable it can be called as much as u want
/*oru particular task perform cheyan venditt use cheyunna block of code aan function
reusable aan
//userdefined function amnd build in fuctions are two type of functions
                    ----syndax---
            function function_name(parameter kodukam ivide(name)){     //ith function declaration --function declare cheyunna samiyath kodukunnath parameter
               console.log(hello+name)
            }
            function_name(anu)               //ith function call  ---function call cheyunna samiyath aan an value koduka argument 
*/
// function function_name(){
//     //code
// }
// function_name()

// function greet(name){  //with parameter
//     console.log("hello "+name);  //content+parameter
    
// }
// greet("anu") //ARGUMENTS INSIDE BRACKET
// greet("manu")


// document.write("hello");

// function sum(a,b){
//     // console.log(a,b)
//     console.log(a+b);
// }
// sum(10,20)

// function sum(a,b){
//  return a+b
// }
// // sum(10,20)  -> not possible
// let result = sum(10,20)
// console.log(result);
// console.log(sum(10,20));

//function declaration nn munneyum function call cheyymnath an hoisting//
// greet()
// function greet(){
//     console.log("hello");
// }


//function expression ore variable ne declare cheythitt athil ore  function ne asign cheyyanth// it is not hoisting 
// const sayHello = function(){
//     console.log("hello");
// }
// sayHello()

//anonymous function
// const sum = function(a,b){
//     console.log(a+b);
// }
// sum(20,20)



// function even (a){
//     return a%2===0 ? "even" : "odd" ;
// }
// console.log(even(4));
// let a=even(2)
// console.log(a);


// function number (num){
//      fact = 1
// for (i=1;i<=5;i++){
//         fact=fact*i;
//     }    
// console.log(fact);
// }
// number(5)


//arrow
// const fun =()=>{
//     console.log("hello");
// }
// fun()

// const sum = (a,b)=>{
//     console.log(a+b);
// }
// sum(20,20)

// const sum = (a,b)=>{
//     return a+b
// }
// let result = sum(10,20)
// console.log(result);

// const sum = (a,b)=> a+b
// console.log(sum(10,20));

// const sum = (a) => a**3
// console.log(sum(3));



// immediately invoked function expression
 
// (function (){
//     console.log("hello");
// })();

(() => {
    console.log("hello");
})();

