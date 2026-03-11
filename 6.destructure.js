let arr = [1, 2, 3, 4, 5, 6, 7];

let [one, two, , , , , seven] = arr;
console.log(one, two, seven);

// Object
let obj = {
  name: "hablu",
  address: "Khablu",
  age: 10,
  street: "10 A B434",
  divison: "Dhaka",
  language: "Bangla",
  hobby: "test",
  location: {
    district: "Dhaka",
    union: "test",
    address: {
      streenNumber: "10A",
      house: "10B",
    },
  },
};

let { street, name, address, age, location:{address:locationAddress}, ...rest } = obj;
// console.log(street, name, address,location, rest);
console.log(locationAddress);
