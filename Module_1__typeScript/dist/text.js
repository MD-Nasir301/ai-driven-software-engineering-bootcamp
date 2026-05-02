"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let myName = "Nasir";
console.log(myName);
let arrSkills = ["Html", "css"];
console.log(arrSkills);
arrSkills.push("abc");
console.log(arrSkills);
arrSkills.push("React");
let id = 55;
id = "ok";
id = true;
console.log(id);
const shirt = {
    name: "Premium Cotton Shirt",
    price: 1250,
    isAvailable: true,
};
console.log(shirt.name);
const abir = {
    name: "Abir",
    age: 30,
    isGraduated: true,
    technologies: ["Html", "css", "React", "node.js", "next.js", "mogoDB"],
};
function showPrice(price) {
    const totalPrice = price + (price * 10) / 100;
    return totalPrice;
}
let totalPrice = showPrice(200);
console.log(`Total Price ${totalPrice}`);
//# sourceMappingURL=text.js.map