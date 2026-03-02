//Function
function operation(a,b){
    console.log(a+b)
}
operation(7,5)

//local variable

function add(c,d){
    let n=(c+d/c)
    console.log(n)
}
add(9,7)

//Global variable
let n;
function add(c,d){
   n=(c+d/c)
}
add(4,7)
console.log(n)

//return

function add(c,d){
    let n=(c+d/c)
    return n
}
console.log(add(9,7))

//task 

function find_odd_or_even(n){
    if (n%2==0){
        return "even";
    }
    return "odd";
}                         
console.log(find_odd_or_even(88))

//as a function store in variable

let oddOreven=find_odd_or_even
console.log(oddOreven(9))

//another method

let oddOreven1 =function (n){
    if (n%2==0){
        return "even";
    }
    return "odd";
}                         
console.log(oddOreven1(11))

//arrow function

let oddOreven2=(a)=> a%2==0? "even": "odd";
console.log(oddOreven2(55))

let add=(a,b)=>a+b;
console.log(add(5,4))

//callback function
//oru function ah inoru funtion  ah pass pandrathu callback function

function operation(op , a , b){
    return op(a,b)
}
let add=(a,b)=>a+b;

function sub(a,b){
    return a-b
}

console.log(operation(sub,2,3))

//task

let mul=(num)=>num*5;
console.log(mul(2))
