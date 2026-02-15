async function myFun() {
  //console.log("hello");
  return "hello"
}
//console.log(myFun());   //with promise
myFun().then(result=>console.log(result))   // only result


function getData(){
    return new Promise(resolve=>{
        setTimeout(()=>{
            resolve("getData")
        },1000)
    })
}
async function showData(){
    console.log("pending");
    let res = await getData()
    console.log(res);
    console.log("Completed");
}
showData()
