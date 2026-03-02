//object
// let user ={
//     name: 'jothi',
//     age: 20,
//     display: function(){

//     }
// }

//class
class User{
   
    constructor(name,age){
        this.name=name;
        this.age=age
    }
    display(){
        console.log('name:',this.name)
        console.log('age:',this.age)
    }
}

let jothi =new User('jothi',20)
console.log(jothi)

class User{
   #name
    constructor(name,age){
        this.#name=name;
        this.age=age
    }
    display(){
        console.log('name:',this.#name)
        console.log('age:',this.age)
    }
    get name(){
        return "Name:"+this.#name;
    }

    set name(name){
        if (name=='pauldon'){
            this.#name='don';
        }
        else{
            this.#name=name;
        }
    }
}

let jothi1 =new User('jothi',20)
jothi1.name='pauldon'
console.log(jothi1.name)

//task
class User{
   #age
   #name
    constructor(name,age){
        this.#name=name;
        this.#age=age
    }
    display(){
        console.log('name:',this.name)
        console.log('age:',this.age)
    }
    get name(){
        return "Name:"+this.#name;
    }
    
    get age(){
        return this.#age
    }
    set name(name){
        if (name=='pauldon'){
            this.#name='don';
        }
        else{
            this.#name=name;
        }
    }

    set age(age){
        this.#age=age
    }
}

let jothi2 =new User('jothi',20)
jothi1.name='pauldon'
console.log(jothi1.name)
 
