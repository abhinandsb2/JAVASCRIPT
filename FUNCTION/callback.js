//ore function nte parameter or arguement aayi matoru functione kodkknathin ann callback fuction kodkkne an call back function
// function x(print){
//     console.log("x called");
//     print()
// }
// x(function(){
//     console.log("y called")
// })


// function mrng(hi){
//     hi()
// }

// function greet(){
//     console.log("hello good morning");
// }
// mrng(greet)


//settimeout 
// setTimeout(()=>{
//     console.log("hello");
// },2000)



//callbackhell
// function step1(callback){
//     setTimeout(()=>{
//         console.log("step 1");
//         callback()
//     },1000)
// }
// function step2(callback){
//     setTimeout(()=>{
//         console.log("step 2");
//         callback()
//     },1000)
// }
// function step3(callback){
//     setTimeout(()=>{
//         console.log("step 3");
//         callback()
//     },1000)
// }
// step1(()=>{
//     step2(()=>{
//         step3(()=>{
//             console.log("step 4")
//         })
//     })
// })


//asynchronus
// console.log("step 1");
// setTimeout(()=>{
//    console.log("step 2")
// },1000)
// console.log("step 3")


//synchronus
// console.log("step 1")
// console.log("step 2")
// console.log("step 3")
// console.log("step 4")
