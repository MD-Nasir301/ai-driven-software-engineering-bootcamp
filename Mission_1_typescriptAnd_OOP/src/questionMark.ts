// ? : ternary operator : decition making
// ?? : nullish coalescing operatr => কাজ করবে শুধু মাত্র null or undefine value এর ক্ষেত্রে।
// ?. optional chaning

const userAge = 21;

const eligibleForMarried = (age: number) => {
  const result = age >= 21 ? "Eligible" : "notEligible";
  console.log(result);
};

eligibleForMarried(userAge);

const userTheme = null;

const selectedTheme = userTheme ?? "lightTheme";

console.log(selectedTheme);

const userTheme1 = " ";
const selectedTheme1 = userTheme1 ? userTheme1 : "light Theme";
console.log(selectedTheme1);

const user: {
  name: string;
  address?: {
    city: string;
    town: string;
    postalCode?: string;
  };
} = {
  name: "Nasir",
};

console.log(user?.address?.postalCode); // এড্রেস না থাকার সত্বেও কোনো এরর দেখাচ্ছে না কিন্তু ? না দিলে এরর আসতো । রেজাল্ট আনডিফাইনই হতো কিন্তু এরর দিত।
