//getter
// setter

class BankAccount {
  readonly userId: number;
  userName: string;
  protected userBalance: number; // prive দিলে চাইল্ড থেকেও এক্সসেস করা যাবে না। আর prodected দিলে করা যাবে।

  constructor(userId: number, userName: string, userBalance: number) {
    this.userId = userId;
    this.userName = userName;
    this.userBalance = userBalance;
  }

  // balance set korche
  //   addBalance(balance: number) {
  //     const totalBaqlance = (this.userBalance += balance);
  //     console.log(totalBaqlance);
  //     return totalBaqlance;
  //   }
  // ‍setter use
  set addBalance(amount: number) {
    this.userBalance = this.userBalance + amount;
  }

  // get korbo
  //   getBalance(){
  //     return this.userBalance
  //   }

  // getter use
  get getBalance() {
    return this.userBalance;
  }
}

const nasirAccount = new BankAccount(101, "Nasir", 1500);
//nasirAccount.addBalance(500); // ফাংশন কল করতে হচ্ছে।
//console.log(nasirAccount.getBalance()); // ফাংশন কল করতে হচ্ছে ।
nasirAccount.addBalance = 500; // Function কল করতে হচ্ছে না । অবজেক্ট এর মতো কল করা যায়।

console.log(nasirAccount.getBalance); // Function কল করতে হচ্ছে না । অবজেক্ট এর মতো কল করা যায়।
