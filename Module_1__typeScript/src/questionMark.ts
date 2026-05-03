// ? : ternary operator : decition making
// ?? : nullish coalescing operatr => কাজ করবে শুধু মাত্র null or undefine value এর ক্ষেত্রে।
// ?. optional chaning

const userAge = 21;

const eligibleForMarried = (age: number) => {
  const result = age >= 21 ? "Eligible" : "notEligible";
  console.log(result)
};

eligibleForMarried(userAge)