//map
//map funstion using to print 
let map=new Map();
map.set(1,'jothi')
.set(2,'pauldon') .set (3,'malani')
console.log(map)

//to read
let map1=new Map();
map1.set(1,'jothi')
.set(2,'pauldon')
 .set (3,'malani')
console.log(map1.get(2))

//to check
let map2=new Map();
map2.set(1,'jothi')
.set(2,'pauldon')
 .set (3,'malani')
console.log(map2.has(2))

//to delete
let map3=new Map();
map3.set(1,'jothi')
.set(2,'pauldon')
 .set (3,'malani')
 map3.delete(3)
console.log(map3)

//to delete all
let map4=new Map();
map4.set(1,'jothi')
.set(2,'pauldon')
 .set (3,'malani')
// console.log(map4)
map4.clear()
console.log(map4)

//to find and check size
let map5=new Map();
map5.set(1,'jothi')
.set(2,'pauldon')
 .set (3,'malani')
console.log(map5.size)

//iterator with of
for (key of map5.keys()){
      console.log(key)
}

for (key of map5.values()){
      console.log(key)
}

//without methos key and value
for (key of map5){
    console.log(key)
}

//set
// let set=new Set()
// set.add('devi')
// .add('yuva')
// console.log(set)

// let set = new Set();
// set.add('code io')
// .add('logic io')
// .add(3);
// console.log(set.has(2))

// for (s of set){
//     console.log(s)
// }

//task

let set = new Set()
set.add(8)
.add(4)
.add(8)
.add(3)
.add(0)
.add(8)
.add(9)
.add(6)
.add(8)
.add(5)
console.log(set.size)
