// const obj = {name : "Diddy", age : 22, salary :20000}
// console.log(obj);
//     //array nn oru data edukanel index aan use cheya athepole object nn oru key value matram edukanel mmal (dot koduth aa keyvalue ne vilikum)
// console.log(obj.age);
// //     //onn add cheyanel 
// obj.email="diddylal12@gmail.com"
// console.log(obj)
// //     //already ullath edit cheyanel
// obj.name="Diddy Kumar"
// console.log(obj)


// //     //oru variable nte ullil multiple objects create cheyan
// const obj1 = [{name:"CHOTTA",age:22},{name:"BHEEM", age: 29}]
// console.log(obj1)
//     //2 or more object ndel ayil ulle oru key value kittan
// console.log(obj1[0].name)


//            //object create
// let item={Name:"leo"}
// let item1= Object.create(item)
// console.log(item1.Name)

//            //object keys
// const studentmark={
//     A:98,
//     B:87,
//     C:79
// }
// console.log(Object.keys(studentmark))

//            //object values
// const studentmark1={
//     A:98,
//     B:87,
//     C:79
// }
// console.log(Object.values(studentmark1))
//       //object entries kodukumbo kodutha key valuesm athnte datayum print cheyth kittum
// console.log(Object.entries(studentmark1))

// const user = {id: 1, name:"diddy"}
// console.log(Object.entries(user))


// //             //object fromentries
// const entries =[["X",10],["Y",20]];
// console.log(Object.fromEntries(entries));

//             //over writting object.assign
// const target ={a:1, b:2};
// const source ={b:4, c:5};
// Object.assign(target,source)
// console.log(target)

//             //multiple source  object.assign
// const target1 ={a:1};
// const source1 ={b:2};
// const source2 ={c:3, d:4};
// Object.assign(target1,source1,source2)
// console.log(target1)

//              //object seal
//              //ithil modification matram pattum pakshe onnum add cheyano delete cheyano pattila
// const user ={name: "kochu", age :22}
// Object.seal(user)
// user.age = 23
// user.city ="kochi"   //ith  kittula
// delete user.name;    //ith kittula
// console.log(user)

//              //object freeze
//              //ithil onnum  add cheyano delete cheyano pattila
// const car = {brand: "tesla", model:"X"}
// Object.freeze(car)
// car.model="y"
// car.year=2025
// delete car.brand 
// console.log(car)

//              //object groupby
//              //ivide grade alle athpole oru keyvalue nte data same aanel ath vech same data ullath oru group aakan vendi use cheya
// const students=[
//     {name: "Anu", grade:"A"},
//     {name: "Ammu", grade:"B"},
//     {name: "Anju", grade:"C"},
//     {name: "Aju", grade:"A"},
//     {name: "Athira", grade:"C"},
// ]
// const grouped=Object.groupBy(students, student => student.grade) //students ne variable to store new one but students is old one
// console.log(grouped)