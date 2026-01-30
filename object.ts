//object
// const user:{
//     id:number,
//     name?:string //?=> optional
// }={
//     id:2,
// }

type vechile={
    car:string,
    price:number,
    isHaving:boolean,
}

const Buying:vechile={
    car:'audi',
    price:30_00_000,
    isHaving:true
}
console.log(Buying);

// //type assertion
// let num : any=1; //converting any to number
// //let nums=<number>num;
// let nums= num as number;
// nums = 6

// //function
// function addnum(x:number,y:number):number{
//     return x+y;
// }
// function log(maasge:string|number):void{
//     console.log(maasge);
// }

//interface
interface house{
    colur:string;
    id?:number;
    readonly year:number;
}

const house1:house={
    colur:'pink',
    year:2022,

}
//house1.year=2020//if i put readonly then i cant modify the year
console.log(house1);
