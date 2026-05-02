let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

// spread operator
//arr1.push(arr2) error  ‍আসবে ।
let arr3: number[] = [...arr1, ...arr2];
console.log(arr3);

const obj = {
  name: "Nasir",
  age: 30,
};

const extraInfo = {
  email: "email@gmail.com",
  role: "admin",
};

const user = { ...obj, ...extraInfo };

console.log(user);

const invite = (...frinds: string[]) => {
  frinds.forEach((friend : string ) =>
    console.log(`I am inviting ${friend} to the party.`),
  );
};

invite("Nasir", "Babu", "Jankar", "Mukul");



