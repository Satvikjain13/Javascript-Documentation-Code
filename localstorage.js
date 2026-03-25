let form = document.getElementById("userForm");
form.addEventListener("submit", function(event){
event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;

localStorage.setItem("username", name);
localStorage.setItem("useremail", email);

console.log("Data stored in local storage");
});