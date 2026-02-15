//imp
//syntax
// try{

// }catch(err){
//     console.log(err);
    
// }finally{

// }

// try{
//     let a=10
//     let result = a+10
//     console.log(result);
    
// }catch(err){
//     console.log(err.message);
    
// }finally{
//     console.log("code executed");
    
// }


//async in try catch
async function fetchUsers() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await response.json()
        console.log(data);
        
    }catch(err){
        console.log(err);
        
    }
}
fetchUsers()