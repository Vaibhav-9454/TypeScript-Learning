let num:number=10;
console.log(num);
console.log("Hello World");
let money:any;

money=100;
money=true;
money="Vaibhav";
console.log(money); 
console.log(money.toUpperCase());



let val2:unknown;
val2=100;
val2="Vaibhav";
if(typeof val2==="string")
console.log(val2.toUpperCase());


let arr:(string|number|boolean)[]=["Vaibhav",100,true];
arr.push(200);
arr.push("Tiwari");
arr.push(false);
console.log(arr);


let tuple:[string,number,boolean];
tuple=["Vaibhav",100,true];
tuple[0].toUpperCase();
console.log(tuple);