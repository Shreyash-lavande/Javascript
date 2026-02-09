// class Bank{
//     constructor(balance,withdrawl){
//         this.balance = balance;
//         this.withdrawl = withdrawl;
//     }

//     totalBalance(){
//         console.log("Total balance : "+this.balance-this.withdrawl);
//     }
// }

// const TB = new Bank(100,50);
// TB.totalBalance();

class Bank{
    constructor(user,balance){
        this.user = user;
        this.balance = balance;
    }

    deposit(amount){
        console.log("Amount deposite : "+this.amount);
        console.log("Total amount : " + this.balance+this.amount);
        // this.balance +=this.amount;
    }

    withdrawl(amount){
        console.log("Amount withdrawl : "+this.amount);
        console.log("Total amount :"+this.balance-this.withdrawl);
        // this.balance-=this.amount
    }

    getbalance(){
        return this.balance;
    }

    

}

let name = prompt("Enter the name : ");
let b = Number(prompt("Balance : "));

const acc = new Bank(name,b);
let d = Number(prompt("Deposite : "));
let w = Number(prompt("Withdrawl : "));
acc.deposit(d);
acc.withdrawl(w);
// document.write(acc.getbalance());