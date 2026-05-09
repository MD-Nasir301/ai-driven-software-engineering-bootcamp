// Generic Function

const arrReturn = <T>(value: T) => {
  return [value];
};

 

const rs1 = arrReturn("bfas");
const rs2 = arrReturn(25);
const rs3 = arrReturn(true);
const rs4 = arrReturn({ name: "Nasir", age: 30 });

// console.log(rs1);
// console.log(rs2);
// console.log(rs3);
// console.log(rs4);

const arrReturn2 = <x, y>(value: x, value1: y) => {
  return [value, value1];
};

const rsA = arrReturn2("bfas", 123);
const rsB = arrReturn2(25, "asfdas");
const rsC = arrReturn2(true, 121);
const rsD = arrReturn2({ name: "Nasir", age: 30 }, [1, 12, 2, 3, 2, 1, 5]);


console.log(rsA);
console.log(rsB);
console.log(rsC);
console.log(rsD);
