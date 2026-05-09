//Static

class Counter {
  static count: number = 0;

  increment() {
    return (Counter.count = Counter.count + 1); // েএখানে this.conunt দেওয়ার কথা ছিল কিন্তু count কে ‍static করাতে সে  
                                                // Counter এর সাথে যুক্ত হয়ে গেছে এবং এজন্য এখন তাকে Counter.count দিতে হচ্ছে।
  }
  decrement() {
    return (Counter.count = Counter.count - 1);
  }
}

const instance1 = new Counter();

console.log(instance1.increment());
console.log(instance1.increment());
console.log(instance1.increment());
console.log(instance1.increment());

const instance2 = new Counter();
console.log(instance2.increment()); // এখানে নতুন করে 1 থেকে গুনা শুরু হওয়ার কথা ছিল। কিন্তু count static দেওয়াতে একই মেমরি থেকে ডাটা নিয়ে কাজ করছে। তাই instance1 যে মেমরিতে 4 রেখেছিল instance2  সেই মেমরি  থেকে 4 এরপর থেকে গুনা শুরু হয়েছে।
console.log(instance2.increment());
console.log(instance2.increment());
console.log(instance2.increment());
