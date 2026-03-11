function myFunc(a, b) {
  console.log(a, b);
}

// myFunc(1, 2);

// function expression
const myFunc1 = function (a, b) {
  console.log(a, b);
};

myFunc1(13, 14);

// arrow function (ES6)

const myFun3 = (a, b) => {
  return a * b;
};

const multiply = myFun3(10, 44);
console.log(multiply);
