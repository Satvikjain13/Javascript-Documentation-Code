const data = [
  {
    id: 1,
    user: { name: "Alice", age: 25 },
    address: { city: "New York" },
    orders: [{ item: "Laptop" }, { item: "Mouse" }]
  },
  {
    id: 2,
    user: { name: "Bob", age: 30 },
    address: { city: "London" },
    orders: [{ item: "Phone" }]
  },
  {
    id: 3,
    user: { name: "Charlie", age: 28 },
    address: { city: "Paris" },
    orders: [{ item: "Tablet" }, { item: "Keyboard" }]
  },
  {
    id: 4,
    user: { name: "David", age: 35 },
    address: { city: "Berlin" },
    orders: []
  }
];

let table = document.getElementById("myTable");

for (let person of data) {

    let row = document.createElement("tr");

    let idCell = document.createElement("td");
    idCell.innerText = person.id;

    let nameCell = document.createElement("td");
    nameCell.innerText = person.user.name;

    let cityCell = document.createElement("td");
    cityCell.innerText = person.address.city;

    let ordersCell = document.createElement("td");

    let orderItems = [];

    for (let order of person.orders) {
        orderItems.push(order.item);
    }

    if (orderItems.length === 0) {
        ordersCell.innerText = "No Orders";
    } else {
        ordersCell.innerText = orderItems.join(", ");
    }

    row.appendChild(idCell);
    row.appendChild(nameCell);
    row.appendChild(cityCell);
    row.appendChild(ordersCell);

    table.appendChild(row);
}


