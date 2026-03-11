// Map, filter, find, optionally,reduce
const products = [
  {
    id: 1,
    name: "iPhone 15",
    category: "phone",
    brand: "Apple",
    price: 799,
    stock: 12,
  },
  {
    id: 2,
    name: "Galaxy S23",
    category: "phone",
    brand: "Samsung",
    price: 699,
    stock: 0,
  },
  {
    id: 3,
    name: "MacBook Air M2",
    category: "laptop",
    brand: "Apple",
    price: 1099,
    stock: 8,
  },
  {
    id: 4,
    name: "Dell XPS 13",
    category: "laptop",
    brand: "Dell",
    price: 950,
    stock: 5,
  },
  {
    id: 5,
    name: "Pixel 8",
    category: "phone",
    brand: "Google",
    price: 599,
    stock: 15,
  },
  {
    id: 6,
    name: "ThinkPad X1",
    category: "laptop",
    brand: "Lenovo",
    price: 1200,
    stock: 3,
  },
  {
    id: 7,
    name: "Galaxy Z Fold 5",
    category: "phone",
    brand: "Samsung",
    price: 1799,
    stock: 4,
  },
  {
    id: 8,
    name: "Surface Laptop 5",
    category: "laptop",
    brand: "Microsoft",
    price: 999,
    stock: 0,
  },
];

// map method
// const newProucts = products.map((product) => {
//  return product.price >= 1000
//     ? {
//         ...product,
//         isExpensive: true,
//       }
//     : { ...product, isExpensive: false };
// });

// console.log(newProucts);

const newProucts = products.map((pd) => {
  return {
    ...pd,
    isExpensive: pd.price >= 1000,
  };
});
// console.log(newProucts);

// filter
const expensiveProducts = products.filter(
  (pd) => pd.price >= 1000 && pd.category === "phone",
);
// console.log(expensiveProducts);

// find
const expensiveProductsFind = products.find((pd) => pd.price >= 1000);
// console.log(expensiveProductsFind);

const expensiveLaptop = products
  .filter((pd) => pd.price >= 1000 && pd.category === "laptop")
  .map((pd) => ({ id: pd.id, name: pd.name, brand: pd.brand }));
console.log(expensiveLaptop);
