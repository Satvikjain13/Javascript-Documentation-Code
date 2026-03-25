//var
var x=10;//declaration
console.log(x);

if(true){
    var a=11;
    var a=12;//in var you can redeclare the variable thats why it is drop in ES5 version
}
console.log(a);//var only respects the function scope not the block scope

//Hoisting
console.log(number);
var number=3;

//let
let age=22;//declaration

if(true){
    let average=55;
}
//console.log(average); //It will give an refernceError because average is in diffrent scope

let z=10;
//let z=15; //It will give a SyntaxError because x is already declared.We cant redeclared it

let y=20;
y=30;//You can update it but not redeclare it

//Hoisting
//console.log(r);//ReferenceError: Cannot access 'r' before initialization
//let r=15;

//const
const PI=3.14;//declaration const means constant values which cant be updated.

const c=10;
//c=9; //It will give a TypeError because const variables cannot be reassigned
//SyntaxError: Identifier 'c' has already been declared (at Letvarconst.js:1:1)

//const d;//give an error because we have to initialize

//const with Objects can still change

const person1 = {
    name:"Satvik"
};
person1.name="Shivam"
console.log(person1);
