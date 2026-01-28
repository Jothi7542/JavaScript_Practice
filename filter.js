function customFilter(a, filterFunc) {
  let result = [];
  for (let i = 0; i < a.length; i++) {
    if (filterFunc(a[i])) {
      result.push(a[i]);
    }
  }
  return result;
}

let arr = [35, 10, 18, 5];
let result = [70, 20, 36, 10];
// let  = (num) => num % 2 === 0;
// let result = [];

console.log(arr.filter((num) => num > 30));
let res = arr.map((num) => num - 10);

console.log(res);

let names = ["antonia", "narayanan", "visalini", "jesudas", "jothi"];
console.log(names.filter((value) => value[value.length - 1] === "i"));

let students = [
  { name: "antonia", age: 17 },
  { name: "narayanan", age: 17 },
  {name:"visalini", age:18},
  {name:"jesudas", age:21},
  {name:"balaji", age:21},
  {name:"jothi", age:19}
];

console.log(students.filter(s => s.age >= 18));