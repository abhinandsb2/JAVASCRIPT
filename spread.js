//spread operator means array and object nte copy or expand vendeettan spread operator use cheyyune(...)
// let arr1 = [1,2,3,4]
// let copy = [...arr1]
// console.log(copy);


let arr1 = [1,2,3,4]
let arr2 = [5,6,7,8]
let arr3 = [...arr1,...arr2]
console.log(arr3);


let obj = {Name : "komu"}
let obj2 = {Age:30}
let obj3 = {...obj,...obj2,Age1:50}
console.log(obj3);

 




