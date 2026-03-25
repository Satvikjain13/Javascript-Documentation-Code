const json ={

    "data": {
    "amount": 1000,
    "currency": "USD"
    },
    "conversionRates": {
    "USD": 1,
    "INR": 83.2,
    "EUR": 0.92,
    "AED": 3.67
    },
    "convertedValues": {
    "INR": 83200,
    "EUR": 920,
    "AED": 3670
},
};

//  const result = json.filter(item => item.data.amount * conversionRates.INR === item.convertedValues.INR);
//  console.log(result)


// for(let i = 0; i < json.data.length; i++){
//     if(json.data[i].amount * json.conversionRates.INR === json.convertedValues.INR){
//         console.log(json.data[i]);
//     }
// }

let amount = json.data.amount;
let rates = json.conversionRates;
let converted = json.convertedValues;

let resultArray=[];

for (let currency in converted) {
  let calculated = amount * rates[currency];

  if (calculated === converted[currency]) {
    resultArray.push( calculated);
    }
  }

console.log(resultArray);


