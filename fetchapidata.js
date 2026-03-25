const api='https://jsonplaceholder.typicode.com/todos/';

const resultt=fetch(api)
console.log(resultt);

fetch(api)
.then(response => response.json())
.then(data => {
    console.log(data);
})
.catch(error => {
    console.log(error); 
})