// union

type UserRole = "admin" | "editor" | "viewer";

const getDashboard = (role: UserRole) => {
  if (role === "admin") {
    return "Admin Dashboard";
  } else if (role === "editor") {
    return "editor panel";
  } else {
    return "Home Page";
  }
};

// console.log(getDashboard("abk"))
console.log(getDashboard("admin"));

// intersection &

type Employee = {
  id: number;
  name: string;
  phone: number;
};

type Boss = {
  admin: boolean;
  email: string;
};

type Admin = Employee & Boss;

const userRobin: Admin = {
  id: 125,
  name: "Robin",
  phone: 0o215022, // সরাসরি 0 দিয়ে নম্বর শুরু করতে দেয় না। 
  admin: true,
  email: "@gmial",
};

console.log(userRobin)