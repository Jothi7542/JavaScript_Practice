//callback function

function greet(name){
    console.log("Hello" +  name)
}

function processUser(callback){
    const name="Jothi"
    callback(name)
}

processUser(greet)

setTimeout(function() {
    console.log("This runs after 2 seconds")

},2000);

//Arrow function

//normal function
function add(a,b){
    return a+b
}
console.log(add(5,8))

//arrow function
const add1=(a,b)=>{
    return a+b
}
console.log(add1(2,3))

//short function in arrow function
const add2=(a,b)=>a+b;
console.log(add2(7,5))