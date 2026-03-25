//JavaScript is dynamically Typed Language we dont have to specify the type explicitly
//First we will talk about primitive datatypes primitive means we 
let num=9039779133; //number we can give integer/decimal values here
console.log(num);//Used for printing 

let isStudent=true;//boolean It has major two value true/false
console.log(isStudent);

let name="Satvik Jain";//string Its a collection of characters you can write string in single coats '' or double coats""
console.log(name);

let f;  //undefined we have not defined the type 
console.log(f);

let image=null;  //null means nothing empty
console.log(image);

let distanceFromEarth=9565264823262652632626263232n;//bigint for larger numbers 
console.log(distanceFromEarth);
console.log(typeof distanceFromEarth);//It will tell the type of variable

let id=Symbol("id");//symbol used as object keys
console.log(id);

//Non Primitive Datatypes
let person = {     //Its an Object It is Store as a Key-value pair
    name:"Satvik Jain",//name is key and Satvik Jain is a Value
    age:22,
    city:"Indore"
}
console.log(person);
console.log(typeof person);

let numbers = [1,2,3,4];//arrays
console.log(numbers[0]);
console.log(typeof numbers);

function greet(){//function = We used function when we have to repeat the task again and again so we write it once and call it as many times as you want
    console.log("Hello");
}
greet();
