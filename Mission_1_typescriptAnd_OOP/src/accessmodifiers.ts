// access >> modify

class BankAccount {
  readonly userId: number;
  userName: string;
  protected userBalance: number; // prive দিলে চাইল্ড থেকেও এক্সসেস করা যাবে না। আর prodected দিলে করা যাবে। 

  constructor(userId: number, userName: string, userBalance: number) {
    this.userId = userId;
    this.userName = userName;
    this.userBalance = userBalance;
  }

  addBalance(balance: number) {
    const totalBaqlance = (this.userBalance += balance);
    console.log(totalBaqlance);
    return totalBaqlance;
  }
}

const nasirAccount = new BankAccount(101, "Nasir", 500);

nasirAccount.addBalance(1000);

class StudentAccount  extends BankAccount {
    test(){
        this.userBalance
    }
}
