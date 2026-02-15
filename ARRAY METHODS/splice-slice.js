// splice 3 items
// to remove specific elements
let numbers = ["1","2","3","4","5"]
numbers.splice(0,3)
console.log(numbers);

// add elemenets
let colors = ["red","yellow"]
colors.splice(1,0,"green","blue")
console.log(colors)

// to replace elements
let things = ["pencil","marker","eraser"]
things.splice(2,1,"pen")
console.log(things);


// slice
let players = ["messi","neymar","ronaldo","mbappe"]
let goat = players.slice(0,2)
// let goat = players.slice(undefined,2)
console.log(goat);
