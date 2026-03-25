
const jsonData = [
    { id: 1, name: "Alice", age: 25, city: "New York" },
    { id: 2, name: "Bob", age: 30, city: "London" },
    { id: 3, name: "Charlie", age: 28, city: "Paris" }
];

let table = document.getElementById("myTable");

for (let person of jsonData) {

    let row = document.createElement("tr");

    let idCell = document.createElement("td");
    idCell.innerText = person.id;

    let nameCell = document.createElement("td");
    nameCell.innerText = person.name;

    let ageCell = document.createElement("td");
    ageCell.innerText = person.age;

    let cityCell = document.createElement("td");
    cityCell.innerText = person.city;

    row.appendChild(idCell);
    row.appendChild(nameCell);
    row.appendChild(ageCell);
    row.appendChild(cityCell);

    table.appendChild(row);
}
