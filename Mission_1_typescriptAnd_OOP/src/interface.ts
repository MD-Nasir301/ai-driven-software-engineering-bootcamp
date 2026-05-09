// interface
interface Iuser {
  name: string;
  age: number;
}

interface UserWithRole extends Iuser {
  id: number;
  role: "admin" | "user";
}

const user: UserWithRole = {
  name: "Nasir",
  id: 123,
  role: "admin",
  age: 30,
};

console.log(user);

// function with interface
interface Add {
  (num1: number, num2: number): number;
}

const add: Add = (num1, num2) => {
  return num1 + num2;
};
const result = add(2, 6);
console.log(result);

// array with interface
interface Arr {
  [index: number]: number;
}
const arr: Arr = [1, 2, 3];

// array with typeAlias
type Arr2 = number[];
const arr2: Arr2 = [2, 3, 4];
