type User = {
  name: string;
  age: number;
  gender: "male" | "female";
  email: string;
  isMaride: boolean;
};

const user: User = {
  name: "Nasir ",
  age: 30,
  gender: "male",
  email: "gmail",
  isMaride: false,
};
console.log(user);

type AddFun = (num1: number, num2: number) => number;

const addFun: AddFun = (num1, num2) => {
  return num1 + num2;
};
