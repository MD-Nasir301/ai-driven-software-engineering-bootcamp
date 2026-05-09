//nullable types

const user = (user: string | null) => {
  const selectedUser = user ?? "allUser";
  console.log(selectedUser);
};

user(null);

// unknown

const discountPrice = (price: unknown) => {
  if (typeof price === "number") {
    console.log("Number", price * 0.1);
  } else if (typeof price === "string") {
    const [value] = price.split(" ");
    console.log("String", Number(value) * 0.1);
  } else {
    console.log("Null, Please Giva a number");
  }
};

discountPrice("100 tk");

// void

const throwError = (msg: string): never => {
  // এই ফাংশন কখনো রিটার্ন করবে না তাই এখানে never ভ্যালু দেওয়া হলো ।
  throw new Error(msg);
};
