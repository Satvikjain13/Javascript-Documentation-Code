let button = document.getElementById("btn");

button.addEventListener("click",()=>{
    console.log("Button is Clicked");
})

let field = document.getElementById("name");

field.addEventListener("input", function(event){
console.log(event.target.value);
});

let form = document.getElementById("form");

form.addEventListener("submit", function(event){
    event.preventDefault();
    console.log("Form is submitted");
});

let box = document.getElementById("box");

box.addEventListener("mouseover", function(){
console.log("Mouse is over the element");
});

let city = document.getElementById("city");

city.addEventListener("change", function(){
console.log("Selected city: " + city.value);
});
