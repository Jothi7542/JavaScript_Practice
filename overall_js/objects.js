/*let car={
    name : "Nexon",
    brand: "TATA",
    engine: "Petrol , diesel ,ev",
    price: 15
};
console.log(car.name)

let EngineOption="Petrol , diesel"
let car1={
    name : "Nexon",
    brand: "TATA",
    "engine Train": EngineOption+",ev",
    price: 15,
    onRoadPrice (price){
        return price+2;
    }
};
console.log(car1.onRoadPrice(11))

let EngineOption1="Petrol , diesel"
let car2={
    name : "Nexon",
    brand: "TATA",
    "engine Train": EngineOption1+"ev",
    price: 15
};
console.log(car2["engine Train"])

//delete value

delete car.price;
 console.log(car) 

//add properties

car['ModelYear']=2026;
console.log(car)

//change value

 car['price']=17;
 console.log(car)

//or to change

 car.price=20;
 console.log(car)*/

 //task

// let user={
//     name: "Jothi",  
//     age:19,                        
// };
// console.log(user.name)
// user.name='Jothi S'
// console.log(user.name)

// delete user.name;
// console.log(user.name)

//using (in) operator to find the key in object

let userDetails={
    name:"Jothi",
    age: 20,
};
// console.log('age' in userDetails)

for (key in userDetails){
    console.log(userDetails[key]) // it gives value
}

for (key in userDetails){
    console.log(key) // it gives key
}

for (key in userDetails){
    console.log(key+':'+userDetails[key]) // it gives both key and value
}
