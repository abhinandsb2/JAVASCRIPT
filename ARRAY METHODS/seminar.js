// push
// adds one ore more elements to the end of an array
let psh = [1, 2, 3];
psh.push(4);      // adds 4 at the end
console.log(psh); // [1, 2, 3, 4]


// pop
// removes the last element of an array
let pp = [1, 2, 3];
let removed = pp.pop();  
console.log(removed); // 3
console.log(pp);     // [1, 2]


// shift
// removes the first element of an array
let shft = [1, 2, 3];
let remove = shft.shift();
console.log(remove); // 1
console.log(shft);     // [2, 3]


// unshift
// adds one or more elements to the beginning of an array
let unsh = [2, 3];
unsh.unshift(1);    
console.log(unsh); // [1, 2, 3]

