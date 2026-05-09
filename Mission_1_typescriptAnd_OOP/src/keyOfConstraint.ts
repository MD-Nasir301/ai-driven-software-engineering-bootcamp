// keyOf : type operator

type RichPeoplesVehical = {
  car: string;
  bike: string;
  cng: string;
};

type myVehicle1 = "bike" | "car" | "cng";
type myVehicle2 = keyof RichPeoplesVehical;

const myVehicle: myVehicle2 = "bike";

type User = {
  id: number;
  name: string;
  address: {
    city: string;
  };
};
const user = {
  id: 222,
  name: "Nasir",
  address: {
    city: "Dhaka",
  },
};

const myName = user["name"];
const myId = user["id"];
const myAddress = user["address"];

const getProperyFromObj = <x>(obj: x, key: keyof x) => {
  return obj[key];
};

const res1 = getProperyFromObj(user, "name");
console.log(res1);
