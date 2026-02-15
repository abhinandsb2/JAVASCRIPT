// function num(...a){
//     console.log(a);
    
// }
// num(1,2,3)


// function num(...a){
//     console.log(a.length);
    
// }
// num(1,2,3,5,6,7)


// function num(...a){
//     return a.reduce((a,b)=> a+b)
    
// }
// console.log(num(1,2,3));

function num(...a){
    console.log(a.filter(num => num%2===0));
    
}
num(1,2,3,4,5,6,7,8,9,10)








