// MAPPING

// const { useState } = require("react");

// let mark = [ 50 , 60 , 70 , 80 , 79]
// mark.map((mark)=>{
//    let newMark = mark + 5
//    console.log(newMark)
// })

// fruits = ["apple" , "banana" , "cherry"]
// fruits.forEach((i)=>{
//    console.log(i.toUpperCase())
// });

// fruits = ["apple" , "banana" , "cherry"]
// let rev = fruits.map((el)=>{
//    let x = el.toUpperCase()
//    console.log(x)
// })

// let n = ["90", "33" , "17"]
// n.forEach((i)=>{
//    console.log(Number(i))
// })

// let n = ["90", "33" , "17"]
// let num = n.map((el)=>{
//    let x = Number(el)
//    return x
// })

// console.log(num)

// let n = [90 , 38 ,83, 99 ,1, 300]
// let high = n[0]
// n.forEach((i)=>{
//    if (i > high){
//        high = i
//    }
// })
// console.log(high)

// let n = [90, 38, 83, 99, 1, 300]
// let count = 0
// n.forEach((i) => {
//    count = count + i
// })
// console.log(count)

// FILTER

// let number = [55, 26, 17, 0, 23, 9, 0, 81];
// let output = number.filter(n => n !== 0);
// console.log(output);

//     let temperature = [25, 28, 27, 24, 26, 23, 31];

// let maxTemp = temperature.filter((eachDay) => {
//    if (eachDay > 25) {
//        return eachDay;
//    }
// });
// console.log(maxTemp);
//     let output=[]

//     for (let i = 0; i < temperature.length; i = i + 1) {
//         if (temperature[i] > 25) {
//             output.push(temperature[i]);
//         }
//     }
//     console.log(output)

// let maxTemp = temperature.filter((eachDay) => {
//    if (eachDay > 25) {
//        return eachDay;
//    }
// });
// console.log(maxTemp);

// let numbers = [55, 26, 17, 0, 23, 9, 0, 81];

// REDUCE

// let marks = [1,2,3,4,5]
// let total = marks.reduce((acc,el)=>{
//    return acc+el
// },1)
// console.log(total)

//  let temp = [87,91,85,84,89]
//  let highTemp = temp.reduce((acc,el)=>{
//      if (acc < el){
//          acc = el
//      }
//      return acc;
//  },temp[0])
//  console.log(highTemp)

// let temperature = [25, 28, 27, 24, 26, 23, 31];
// let maxTemp = temperature.filter((eachDay) => {
//    if (eachDay > 25) {
//        return eachDay;
//    }
// });
// console.log(maxTemp);

// let names=["John","Steve","Ravi"]
// let newName = names.map((names)=>{
//    return "Mr."+names
// })
// console.log(newName)

// let num = [3,7,12,18,21]
// let div = num.filter((three)=>{
//    if (three % 3== 0){
//        return three
//    }
// })
// console.log(div)

// age = [12,18,21,14,25,16,30]
// let res = age.filter((ages)=>{
//    if (ages > 18){
//        return ages
//    }
// })
// console.log(res)

// let country = {'India' : 'Delhi',
//                'Japan' : 'Tokyo',
//                'France' : 'Paris',
//                'Italy' : 'Rome',
//                'Australia' : 'Canberra'
// }
// for (let key in country){
//    console.log(country[key] + " : "+ key)
// }

// let arr = [1, 2, 3, 4, 5];
// for (let i in arr) {
//  console.log(i);
// }

// let a = [ 1,2,3]
// let b = ['a','b','c']

// res = []
// for (let i=0; i<a.length;i++){
//    res.push(a[i])
// }
// for (let i=0; i<b.length;i++){
//    res.push(b[i])
// }
// console.log(res)

// var res = [...a,...b]
// console.log(res)

// var user ={
//    name : 'Peter Parker',
//    occupation : 'Spider-man Avengers'
// }

// var skills = {

// }

// let item = [ 'egg', 6.50, 20]
// let [name,price,quantity]=item

// console.log(name)
// console.log(price)
// console.log(quantity)

// let user = {name: 'John', years : 30 }
// let add = {isAdmin : true}

// var userDetails = {
//     ...user, 'isAdmin':true
// }

// console.log(userDetails)

// ?? option 1
// let {name,years}=userDetails
// console.log(name)
// console.log(years)

// option 2
// console.log(userDetails['name'])
// console.log(userDetails['years'])

// const response = {
//  username: "john",
//  token: "abc123",
//  roleID: "admin",
//  profile: "manager",
// };

// let {username,token,...myProfile} = response
// let car = {username : username , token : token}
// console.log(car)
// console.log(myProfile)


// let nums = [10,12,32,43]
// let [,,third]=nums 
// console.log(third)