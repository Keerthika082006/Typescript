interface personInterface{
    name:string;
    id:number;
    register():string;
}

class person implements personInterface{
    id:number;
    name:string
    
    constructor(id:number,name:string){
        this.id=id;
        this.name=name;
        console.log(123);
    }
    register(){
        return `${this.name} is now registered`
    }
}
// const ob1=new person(45,'keer');//whwenever the object crated constructor will run
// const ob2=new person(35,'akil');
// console.log(ob1,ob2);

//class extends another class
class employe extends person{
    position: string;


    constructor(id:number,name:string,position:string){
        // super() must be called before this
        // Used only in child classes
        // Required if parent has a constructor

        super(id,name) //super is used to call the parent (base) class constructor or methods from a child class.
        this.position=position
    }
}
const ob1 = new employe(2,'keer','SDE');
console.log(ob1);


