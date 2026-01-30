// let sales : number=123_456_789;
// let course : string = 'TypeScript';
// let is_published : boolean = true;
// let level:any //data type

// const enum size  {Small=5, Medium,Large};
// let mySize : size = size.Medium;
// console.log(mySize);

// function calculateTax(income:number,taxYear:number):number{
//     if(taxYear<2022)
//         return income*1.2;
//     return income*1.3;
// }
// calculateTax(10_000,2020)

//object
let employee:{
    readonly id:number,//cannot change it later
    name:string;
    retire:(data:Date)=>void
}={
    id:1,
    name:'keer',
    retire : (date:Date)=>{
        console.log(date);
  }
}

console.log(employee);


