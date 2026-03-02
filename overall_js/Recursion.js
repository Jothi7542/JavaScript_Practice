//JSON - Javascript object notation

//object create convert to json string
let user={
    name : 'jothi',
    age: 19,
    salary: 10000
};
console.log(JSON.stringify(user))

//string convert to object
let user1='{"name":"jothi", "age":23}';
console.log(JSON.parse(user1))

//date and time
let bday=new Date('2006-11-01')
console.log(bday.getDate());

//recursive fuction
// - base case
// - update statement
// - recursive call

function factorial(n){
    if (n==1){
        return 1
    }
    return n*factorial(n-1)
}
console.log(factorial(5))

//task
function add(n){
    if (n==1){
        return 1
    }
    return n+add(n-1)
}
console.log(add(5))
