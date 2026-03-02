let a={
    name : 'pauldon'
}

function User(a){
    this.name = a;
    this.age=function(){
        return 19;
    }
}

let pauldon = new User('pauldon'); 
let jothi =new User ('jothi');   // pauldon name is called identifier
console.log(pauldon.age())

//task

function Add(){
    this.a=7;
    this.b=5;
    this.add=function(c){
        return this.a+this.b+c
    }
}
let sum= new Add();
console.log(sum.add(4,2))