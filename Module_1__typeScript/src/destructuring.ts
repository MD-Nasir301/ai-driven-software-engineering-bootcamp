// Object Destructuring
// array destructuring

const user = {
  id: 122,
  name: {
    firstName: "Nasir",
    lastName: "Babu",
  },
  age: 30,
  email: "email@gmail.com",
  skills: ["Html", "react", "typeScrip"],
};

let {
  id,
  age,
  name: { firstName },
} = user;

console.log(firstName);

const arr = ["Rahim", "Korim", "Abir"];

const [,a] = arr;
console.log(a)
