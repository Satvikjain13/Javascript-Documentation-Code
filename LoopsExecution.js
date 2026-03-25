//“For each” iterating an array
let arr = [10,20,30,40,50];

arr.forEach(function(num) {
    console.log(num);
});

//“For each” iterating an object
let student = {
    name:"Satvik Jain",
    age:22,
    course:"MCA"
};
Object.entries(student).forEach(function([key, value]) {
    console.log(key + ":" +value);
});

//for...in iterating an object
for(let key in student){
    console.log(key + ":" + student[key]);
}

//for...of iterating an object
let person = {
    name: "Shiv",
    age: 24,
    course: "MCA"
};

for(let [key,value] of Object.entries(person)){
    console.log(key, value);
}
