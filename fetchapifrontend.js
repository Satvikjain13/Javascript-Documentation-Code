let api = "https://jsonplaceholder.typicode.com/users";
let container = document.querySelector(".container");

fetch(api)
.then(res => res.json())
.then(data => {
    container.innerHTML = "";

    for(let user of data){
        let card = document.createElement("div");
        card.className = "card";

        let name = document.createElement("h3");
        let email = document.createElement("p");
        let city = document.createElement("p");

        name.innerText = "Name: " + user.name;
        email.innerText = "Email: " + user.email;
        city.innerText = "City: " + user.address.city;

        card.appendChild(name);
        card.appendChild(email);
        card.appendChild(city);

        container.appendChild(card);
    }
})
.catch(err => {
    container.innerText = "Failed to load data";
});


