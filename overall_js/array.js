//this all problem are single dimesnsion array like linear irukurathu
//array

let veges =new Array();
veges=['carrot','betroot'];

console.log(veges);

//another method to create array

let veges1 = []
veges1=['carrot','betroot'];

console.log(veges1);

//simple way

let veges2 = ['carrot','betroot']

console.log(veges2);


let veges3= ['carrot','betroot']
console.log(veges3[1]);

let veges4= ['carrot','betroot',{name:'jothi ', age: 19},true , false , undefined, null , 75]
console.log(veges4[2].name);

let veges5= ['carrot','betroot',{name:'jothi ', age: 19},function add (a,b) {return a+b} , true , false , undefined, null , 75]
console.log(veges5[3](7,5));

//add value in array
let veges6= ['carrot','betroot']
veges6[2]='potato'
console.log(veges6[2]);

//another way to add
let veges7= ['carrot','betroot','pumpkin']
console.log(veges7.pop())
// veges7.unshift('beans')
console.log(veges7);

let veges8= ['carrot','betroot','pumpkin']
console.log(veges8.shift())
console.log(veges8);

//to print all tha value
let veges9= ['carrot','betroot','pumpkin']
for (vege of veges9){
    console.log(vege)
}

let veges10= ['carrot','betroot','pumpkin']
for (vege in veges10){
    console.log(veges10[vege])
}

let veges11= ['carrot','betroot','pumpkin']
    console.log(veges11.length)

//two dimension array like matrics 
let mat=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]
// console.log(mat)

for (let i=0 ; i<mat.length;i++){
     for (let j=0; j<mat[i].length;j++){
        console.log(mat[i][j])
     }
}                             