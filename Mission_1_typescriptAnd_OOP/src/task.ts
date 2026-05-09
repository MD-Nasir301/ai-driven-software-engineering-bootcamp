type UserResponse = {
  info?: {
    address?: {
      zipCode?: string;
    };
  };
};


const getZipCode = (user: UserResponse) => {
  return user?.info?.address?.zipCode ?? "0000";
};

const user1 = {
  info: {
    address: {
      zipCode: "2546",
    },
  },
};
const user2 = {
  info: {
    address: {},
  },
};

console.log(getZipCode(user1));
console.log(getZipCode(user2));
