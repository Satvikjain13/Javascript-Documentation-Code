//Arrays
let numberss = [10, 20, 30, 40];
console.log(numberss[0]); // 10
console.log(numberss[2]); // 30

//Entry Control Loop
//for loop
//syntax for(initialization; condition; increment/decrement){
//    body
//}
for(let i=0;i<numberss.length;i++){ //for is ued when iteration  is known 
    console.log(numberss[i]);
}

//while
let i=1;
while(i<=5){//while is used when the number of iterations is not known
    console.log(i);
}

//Exit Control loop
//do-while
do{ //do while print value atleast one time than check the condition
    console.log(i);
}while(i<=5);

//for..of loop
for(let number of numberss){
    console.log(number);
}


//Objects
let person2= {
  name: "Satvik",
  age: 21,
  city: "Indore"
};

console.log(person2.name);
console.log(person2.name);


let student = {
   name: "Satvik",
   age: 21,
   course: "MCA"
};

//for..in loop its for printing keys
for(let key in student){
   console.log(key);
}
null===null