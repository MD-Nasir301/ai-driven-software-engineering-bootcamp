
let myName: string = "Nasir";

console.log(myName);

let arrSkills: string[] = ["Html", "css"];

console.log(arrSkills);
arrSkills.push("abc");
console.log(arrSkills);
arrSkills.push("React");

let id: number | string | boolean = 55;

id = "ok";
id = true;

console.log(id);

interface Product {
  name: string;
  price: number;
  isAvailable: boolean;
}

const shirt: Product = {
  name: "Premium Cotton Shirt",
  price: 1250,
  isAvailable: true,
};
console.log(shirt.name);

interface student {
  name: string;
  age: number;
  isGraduated: boolean;
  technologies: string[];
}

const abir: student = {
  name: "Abir",
  age: 30,
  isGraduated: true,
  technologies: ["Html", "css", "React", "node.js", "next.js", "mogoDB"],
};

function showPrice(price: number): number {
  const totalPrice = price + (price * 10) / 100;
  return totalPrice;
}

let totalPrice = showPrice(200);
console.log(`Total Price ${totalPrice}`);
