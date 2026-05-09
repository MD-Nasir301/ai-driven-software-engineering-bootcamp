class BankAccount {
  name: string;
  age: number;
  private balance: number; // encapsulaiton করে দিলাম। বাহির থেকে access করা যাবে না।

  constructor(name: string, age: number, balance: number) {
    this.name = name;
    this.age = age;
    this.balance = balance;
  }

  addBalance(amount: number) {
    const totalbalance = (this.balance += amount);
  }
}

const nasirAccount = new BankAccount("Nasir", 20, 0);

nasirAccount.addBalance(20);
