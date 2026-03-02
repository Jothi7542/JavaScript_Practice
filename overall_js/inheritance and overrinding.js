//inheritance

class Animal{
    legs;
    tail;

    constructor(legs,tail){
        this.legs=legs;
        this.tail=tail
    }

    display(){
        console.log(this.legs)
        console.log(this.tail)
    }
}

class Human extends Animal {
    nationality;
    constructor(legs,tail,nationality){
        super(legs,tail);
        this.nationality=nationality;
    
    }
     
}

let anime = new Animal(2,false)
anime.display();

let joe = new Human(4,false,'indian')
console.log(joe)

//overrinding

class Animal{
    legs;
    tail;

    constructor(legs,tail){
        this.legs=legs;
        this.tail=tail
    }

    display(){
        console.log('Animal display')
        console.log(this.legs)
        console.log(this.tail)
    }
}

class Human extends Animal {
    nationality;
    constructor(legs,tail,nationality){
        super(legs,tail);
        this.nationality=nationality;
    
    }
    
     display(){
        console.log('Humam display')
        console.log(this.legs)
        console.log(this.tail)
    }
}

let anime1 = new Animal(2,false)
anime1.display();

let joe1 = new Human(4,false,'indian')
console.log(joe1)


