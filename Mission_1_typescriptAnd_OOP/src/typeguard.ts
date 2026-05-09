// type guard
// in typeof

const add = (num1: number | string, num2: number | string) => {
  if (typeof num1 === "number" && num2 === "number") {
    return num1 + num2;
  } else return num1.toString() + num2.toString();
};

console.log(add(4, 2));
console.log(add(4, "5"));

// in guard

type Normal = {
  name: string;
};
type Admin = {
  name: string;
  role: "Admin";
};

const getUserInfo = (user: Normal | Admin) => {
  if ("role" in user) {
    console.log(user.name, user.role);
  } else console.log(user.name);

  return user;
};

getUserInfo({ name: "Nasir" }); // role পাঠালেও রাইট , না পাঠালেও রাইট। করণ সে দুই রকম টাইপই গ্রহণ করে।
getUserInfo({ name: "Nasir", role: "Admin" });
