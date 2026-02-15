// //1
// let nam = "Hello"
// console.log(nam.reverse);

// //2
// const str = "programmimg";
// console.log(str.charAt(0).toUpperCase()+str.slice(1));

// //3
// const js = "     JavaScript     ";
// console.log(js.trim());

// //4
// const fru = "apple,banana,grapes";
// console.log(fru.split(","));

// //5
// const wrd = "I am learning JavaScript";
// console.log(wrd.includes("am"));

// //6
// let today = new Date();
// console.log(today);
// console.log(today.getDay());

//7
// let today = new Date()
// console.log(today.toLocaleTimeString());
// console.log(today.toDateString());
// console.log(today.toTimeString());
// console.log(today.toLocaleDateString());


let today = new Date();

// First day of the current month
let firstDay = new Date(today.getFullYear(), today.getMonth(), 1);

// Last day of the current month
let lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);

console.log("First Day:", firstDay.toDateString());
console.log("Last Day:", lastDay.toDateString());
