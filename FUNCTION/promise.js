//asynchronus functions structured way il handling and call back hell ine prevent cheyyanum
// let myPromise = new Promise((resolve,reject)=>{
//     let success= true 
//     setTimeout(()=>{
//         if(success){
//             resolve("success")
//         }else{
//             reject("rejected")
//         }
//     },1000)
// })
// myPromise
// .then(result=>console.log(result))
// .catch(err=>console.log(err))


function step1(){
    return new Promise(resolve=>{
        setTimeout(()=>{
            console.log("step 1");
            resolve()
        },1000)
    })
}

function step2(){
    return new Promise(resolve=>{
        setTimeout(()=>{
            console.log("step 2");
            resolve()
        },1000)
    })
}

function step3(){
    return new Promise(resolve=>{
        setTimeout(()=>{
            console.log("step 3");
            resolve()
        },1000)
    })
}
step1()
.then(()=>step2())
.then(()=>step3())
.then(()=>console.log("completed"))
