// //de structuring helps to store elements from arrays and objects to separate variables
// let arr = [10,20,30]
// // let [a,b,c]=arr
// // console.log(a,b,c);

// let [a,,c,d=10]=arr 
// console.log(a);
// console.log(c);
// console.log(d);


// let obj = {name:"komu",age:50,course:"PFS"}
// let {name,age,course,place="earth"}=obj
// console.log(place,age);


//function parameter destructuring
 function add({a,b}){
    console.log(a,b);
    
 }

 let num = {a:10,b:20}
 add(num);