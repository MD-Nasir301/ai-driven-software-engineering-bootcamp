// Function
// arow function , normal Function

function add(num1: number, num2: number): number {
  console.log(num1 + num2);
  return num1 + num2;
}
add(2, 1);

const multiple = (num1: number, num2: number): number => {
  console.log(num1 * num2);
  return num1 * num2;
};

multiple(2, 3);

// method

const userInfo = {
  name: "Nasir",
  age: 31,
  balance: 5000,
  addBalance(money: number): string {
    this.balance += money;
    return `Hello I am ${this.name} and my balance is ${this.balance}.`;
  },
};

console.log(userInfo.addBalance(1000));

const arr: number[] = [1, 2, 3, 4, 5];

const sqrArray = arr.map((elem: number): number => elem * elem);
console.log(sqrArray);
