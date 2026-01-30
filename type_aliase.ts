// type Employe ={//can reuse in any place
//     readonly id:number|string,
//     UserName: string,
//     retire:(date:Date)=>void
// }

// let employe:Employe={
//     id:1,
//     UserName:'keerthi',
//     retire:(date:Date)=> {
//         console.log(date);
//     },
// }
//     console.log(employe);

// //union type
// //narrowing
// function add(value:number|string){
//     if(typeof value==='number'){
//        console.log(value+2);
       
//     }
//     else{
//         console.log(add.length);
         
//     }
// }
// add("3kg");
// add(5)

//intersection type
type car={
    carname:string;
    year?:number;
}
type bike={
    bikename?:string;
    price?:number;
}
type every=car&bike;
let  vechile:every={
    carname:"audi",
    bikename:"scooty"
}
console.log(vechile);

//literals (exact,specific)
//let quantity : 50|100 =10;
//let metric:'cm'|'inch'='cm';

function greetings(name:string|null){
    if(name)
        console.log(name.toLowerCase());
    else
        console.log('Hola!');
        
}
greetings(null);


