// array , object, function, class, interface, type alial, union type, tuple, enum, any, unknown, never, void

let bazzarList: string[] = ["eggs", "milk", "tomato", "potato"];

console.log(bazzarList);

let admin: [string, number] = ["sdfasdf", 451];

admin.push("fasre");

admin.push("dslfsd");
console.log(admin);

let location: readonly [number, number] = [232, 521];

//location.push(265)

// reference type : object

const user: {
  organization: "NBk Bazar"; // Value type মানে এই ভ্যালুই ফিক্স থাকবে।
  firstName: string;
  middleName?: number; //optional operator
  lastName: string;
} = {
  organization: "NBk Bazar",
  firstName: "Nasir",
  lastName: "Babu",
};

const user1: {
  readonly organization: "Babu Bazar";
  firstName: string;
  lastName: number;
} = {
  organization: "Babu Bazar",
  firstName: "Nasir",
  lastName: 231,
};

console.log(user1);
