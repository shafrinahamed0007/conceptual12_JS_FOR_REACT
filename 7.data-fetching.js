// const fetchUsers = () => {
//   fetch("https://jsonplaceholder.typicode.com/users")
//     .then((res) => res.json())
//     .then((data) => {
//       console.log(data);
//       throw new Error("Unknown error");
//     })
//     .catch((e) => console.log(e, "catch block triggered"));
// };

// fetchUsers();

const fetchUsers = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.log(err.message, "err block triggered");
  } finally{
    console.log("I am finally block, always triggered")
  }
};
fetchUsers();
