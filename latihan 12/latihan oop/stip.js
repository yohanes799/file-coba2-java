// function Mobil(merk, tahun) {
//     this.merek = merk;
//     this.tahun = tahun;

//     this.Info =  function xc() {
//         console.log(`ini adalah mobil dengan merek ${this.merek} dengan tahun ${this.tahun}`)
//     }
// }



// const mobil = new Mobil("Toyota", 2000);

// mobil.Info();

//////////////////////////////////////////////
// latihan Class

// class Mobil {
//     constructor(merk,tahun) {
//         this.merk = merk;
//         this.tahun = tahun;
//     }

//     info(){
//         console.log(`${this.merk} keluaran tahun ${this.tahun}`);
//     }

//     umur(){
//         const tahunSekarang = new Date().getFullYear();
//         const usia = tahunSekarang - this.tahun;
//         console.log(`${this.merk} berumur ${usia} tahun`);
//     }
// }

// const result = new Mobil("Toyota", 2020);
// result.info();
// result.umur();


//////////////////////////////////////////////////////////
/// latihan methode super

// class Person {
//     constructor(name) {
//         this.name = name;
//     }

//     displayInfo(){
//         console.log(`${this.name}`);
//     }
// }

// class Student extends Person {
//     constructor(name, studentId) {
//         super(name);
//         this.studentId = studentId;
//     }

//     info(){
//         console.log(`this is ${this.name} dengan id ${this.studentId}`);
//     }
// }

// const v = new Student("Yohan", 23456);
// v.info();

///////////////////////////////////////////

// latihan set and get class

// class Product {
//     constructor(name, price) {
//         this._name = name;
//         this._price = price;
//     }

//     get name(){
//         return this._name ;
//     }

//     set name(value){
//         if (typeof value === 'string' && value.length > 0) {
//             this._name = value;
//         } else {
//             console.log('Nama tidak valid!');
//         }
//     }

//     get price(){
//         return  `Rp${this._price.toLocaleString('id-ID')}`;

//     }

//     set price (number){
//         if (number > 0) {
//             this._price = number;
//         } else {
//             console.log("tidak boleh negatif");
//         }
//     }

// }

// const p = new Product('Buku', 10000);
// console.log(p.name); // Buku
// console.log(p.price); // Rp10.000

// p.price = -5000; // Tidak boleh
// console.log(p.price); // Rp10.000 (tidak berubah)


//2. 
// class BankAccount {
//     constructor(owner, balance) {
//         this._owner = owner;
//         this._balance = balance;
//     }

//     get owner(){
//         return this._owner;
//     }

//     set owner(name){
//         if (name === "string" && name.lenght > 0 || name.lenght <= 3) {
//             return name = this.owner;
//         } else{
//             console.log(`code harus minim 3 digit`);
//         }
//     }

//     get balance(){
//         return this._balance;
//     }

//     set balance(value){
//         if (value > 0 ) {
//             return value = this._balance;
//         } else{
//             console.log(`tidak boleh negatif`);
//         }
        
//     }

//     deposit(amount){
//         if ( amount > 0) {
//            let add =  this._balance += amount;
//             return add;
//         }
//     }

//     widthdraw(amount){
//         if (amount > 0 && amount < this._balance) {
//             this._balance-= amount;
//             return this._balance;
//         }
//     }

//     info(){
//         console. log(`nama akun ${this._owner} dan saldonya ${this._balance}`);
//     }
// }

// const x = new BankAccount("yohan", 20000);
// x.info();
// x.deposit(9000);
// x.info();
// x.widthdraw(1000);
// x.info();

//////////////////////////////////////////////////////
//latihan public class field

//1.

// class Car {
//     brand = "Toyota";
//     year = 2020;

//     info() {
//         console.log(`mobil ini adalah mobil ${this.brand} ${this.year}`);
//     }
// }

// const user = new Car();
// user.info();

// //2.

// class BankAccount{
//     owner = "Anon";
//     balance = 0;

//     deposit(value){
//       this.balance +=value;
//     }

//     checkBalance(){
//         console.log(`saldo anda ${this.balance}`);
//     }
// }

// const x = new BankAccount();
// x.deposit(2000);
// x.checkBalance();

/////////////////////////////////////////////////////////
// latihan private class field

// class BankAccount{
//     #balance = 0;

//     deposit(amount){
//         this.#balance+= amount;
//     }

//     widthdraw(amount){
//         this.#balance -= amount;
//     }

//     getBalance(){
//         return this.#balance;
//     }
// }

// const myAccount = new BankAccount();
// myAccount.deposit(100000);
// myAccount.widthdraw(5000);

// console.log(myAccount.getBalance().toLocaleString());


///////////////////////////////////////////////////////

//latihan private methode

// class Calculator {
//     add(a,b){
//         this.result = a + b;
//         console.log(this.result);
//     }

//     #logResult(result){
//          this.result = result;
//     }
// }

// const hasil = new Calculator();

// hasil.add(2,4) /// salah


// class Calculator {
//     add(a,b){
//         let result = a + b;
//         this.#logResult(result);
//     }

//     #logResult(result){
//         console.log(`hasilnya adalah ${result}`);
//     }
// }

// const hasil = new Calculator();
// hasil.add(2,4) //// benaR
// // hasil.#logResult()

// //2. 

// class BankAccount {
//   constructor(owner, balance) {
//     this.owner = owner;
//     this.balance = balance;
//   }

//   // Private method
//   #logTransaction(type, amount) {
//     console.log(`Transaction: ${type} ${amount}`);
//   }

//   // Public method: deposit
//   deposit(amount) {
//     this.balance += amount;
//     this.#logTransaction("deposit", amount);
//   }

//   // Public method: withdraw
//   withdraw(amount) {
//     this.balance -= amount;
//     this.#logTransaction("withdraw", amount);
//   }
// }

// const account = new BankAccount("Budi", 1000);
// account.deposit(500);   // Transaction: deposit 500
// account.withdraw(300);  // Transaction: withdraw 300
// console.log(account.balance);  // 1200

//3.

// class User{
//     // properti
//     constructor(username, password){
//         this.username = username;
//         this.password = password;
//     }

//     // private methode
//     #validatePassword(password){
//         if (password.length > 0 && password.length <= 8) {
//             console.log(`password anda adalah ${this.password}`)
//         } else{
//             console.log("password maximum 8 karakter");
//         }
//     }

//     register(password){
//         this.password = password;
//         this.#validatePassword(password);
//     }
// }

// const regist = new User("Yohan");
// regist.register(123474849556);

/// lebih update

// class User {
//     // constructor
//     constructor(username, password = "") {
//         this.username = username;
//         this.password = password;
//     }

//     // private method
//     #validatePassword(password) {
//         if (typeof password !== "string") {
//             console.log("Password harus berupa teks (string).");
//             return;
//         }

//         if (password.length > 0 && password.length <= 8) {
//             console.log(`Password anda adalah: ${password}`);
//         } else {
//             console.log("Password maksimum 8 karakter.");
//         }
//     }

//     // method untuk mendaftar
//     register(password) {
//         this.password = password;
//         this.#validatePassword(password);
//     }
// }

// // Pemanggilan
// const regist = new User("Yohan");
// regist.register("abc12345");  // password valid (8 karakter)

//4.

// class AuthSystem {
//   #storedUsername;
//   #storedPassword;

//   constructor(username, password) {
//     this.#storedUsername = username;
//     this.#storedPassword = this.#encryptPassword(password);
//   }

//   // Public method
//   login(inputUsername, inputPassword) {
//     if (inputUsername !== this.#storedUsername) return false;
//     return this.#isPasswordMatch(inputPassword);
//   }

//   // Private method
//   #encryptPassword(password) {
//     return password + "##"; // Simulasi enkripsi
//   }

//   // Private method
//   #isPasswordMatch(inputPassword) {
//     return this.#encryptPassword(inputPassword) === this.#storedPassword;
//   }

//   // Optional: Tambahan fitur untuk mengganti password
//   changePassword(oldPassword, newPassword) {
//     if (this.#isPasswordMatch(oldPassword)) {
//       this.#storedPassword = this.#encryptPassword(newPassword);
//       console.log("Password changed successfully.");
//       return true;
//     } else {
//       console.log("Old password incorrect.");
//       return false;
//     }
//   }
// }

// // 🔍 Contoh Penggunaan
// const auth = new AuthSystem("admin", "12345");

// console.log(auth.login("admin", "12345")); // true
// console.log(auth.login("admin", "wrong")); // false
// console.log(auth.login("user", "12345"));  // false

// auth.changePassword("12345", "newpass");    // success
// console.log(auth.login("admin", "newpass")); // true


// //5. 
// class Temperature {
//     #convertToFahrenheit(c) {
//         return (c * 9 / 5) + 32;
//     }

//     #convertToCelsius(f) {
//         return (f - 32) * 5 / 9;
//     }

//     toFahrenheit(celsius) {
//         return this.#convertToFahrenheit(celsius);
//     }

//     toCelsius(fahrenheit) {
//         return this.#convertToCelsius(fahrenheit);
//     }
// }

// const result = new Temperature();
// console.log(result.toCelsius(104));      // should log 40
// console.log(result.toFahrenheit(40));    // should log 104

// 6.

// class User {
//     constructor(name) {
//         this.name = name;
//     }

//     #generateID(){
//         const random = Math.floor(Math.random()* 1000);
//         return random;
//     }

//     getID(){
//         this.#generateID;
//     }
// }

// const v = new User("yohan");
// console.log(v.name);

//7.

// class EmailUser {
//     constructor(email){
//         this.email =email;
//     }
//     #validateEmail(){
//         return this.email.includes('@');
//     }

//     isValid(){
//         return this.#validateEmail();
//     }
// }

// const u1 = new EmailUser("Yohanes@gmail.com");
// console.log(u1.isValid());

// const u2 = new EmailUser("salahFormat.com");
// console.log(u2.isValid());

//8.

// class Circle {
//     constructor(radius){
//         this.radius = radius;
//     }

//     #calculateArea(){
//         return Math.PI * this.radius**2 ;
//     }

//     getArea(){
//         return this.#calculateArea();
//     }
// }

// const c = new Circle(7);
// console.log(c.getArea()); // 153.94


/////////////////////////////////////////////////
// latihan static class field 

//1. 

// class User {

//     static count = 0;

//     constructor(name){
//         this.name = name;
//         User.count++;
//     }

//     static getUserCount(){
//         return User.count;
//     }
// }

// const user1 = new User("Alice");
// const user2 = new User("Bob");

// console.log(User.getUserCount()); // Output: 2


//2. 
// class MathHelper {
//     static PI = 3.12159;
//     static circleArea(radius){
//         const result = MathHelper.PI * radius *radius;
//         return result;
//     }
// }
// console.log(MathHelper.PI); // Output: 3.14159
// console.log(MathHelper.circleArea(10)); // Output: 314.159

//3. 

// class Vehichle {
//     static type = "Generic Vehicle";
// }

// class Car extends Vehichle {
// }

// console.log(Car.type); // Output: Generic Vehicle


/////////////////////////////////////////////////////////////
// latihan throw Error

//1. 
// function cekUmur(umur) {
//     if (umur < 18) {
//         throw new Error ("Umur harus 18 tahu keatas");
//     }
    
//     return console.log("boleh");

// }

// cekUmur(40);

// //2.

// function Kali(a,b) {
//     if (typeof a !== "number" && typeof b !== "number") {
//         throw new Error("harus angka");
//     }
//     return console.log(a*b);
// }

// Kali(9,3);

//3. 

// function cekEmail(email) {
//     if (typeof email !== "string" || email.includes("@") ) {
//         throw new Error("tidak ada unsur email");
//     }

//     return "email berhasil";
// }

// cekEmail("user@gmail.com");

// function cekEmail(email) {
//   if (typeof email !== 'string' || !email.includes('@')) {
//     throw new Error("Email tidak valid");
//   }

//   return "Email valid";
// }


//  cekEmail("user@mail.com"); // "Email valid"
// cekEmail("usermail.com");  // Error: Email tidak valid

//console.log(cekEmail("user@mail.com")); // Output: Email valid
//console.log(cekEmail("usermail.com"));  // Error: Email tidak valid


///////////////////////////////////////////////////////////////////////
// latihan try and catch

//1.
// function parseJSON(jsonString) {
//   try {
//     return JSON.parse(jsonString);
//   } catch (error) {
//     return "Invalid JSON";
//   }
// }

// // Contoh penggunaan:
// console.log(parseJSON('{"name":"Ayu"}'));     // { name: "Ayu" }
// console.log(parseJSON('invalid JSON'));       // "Invalid JSON"
// console.log(parseJSON('{"age":25, "city":"Bali"}')); // { age: 25, city: "Bali" }


//2. 
// function widthdraw(balance, amaount){
    

//       try {
//         if(amaount > balance){
//           throw new Error("saldo tidak cukup");
          
//         }
//       } catch (error) {
//         console.log(error.message);
//       }

//       return balance - amaount;
// }

// // console.log(withdraw(1000, 500)); // 500
// // console.log(withdraw(300, 400));  // "Saldo tidak cukup"

// console.log(widthdraw(1000, 50));
// console.log(widthdraw(500,600))

//3.

// function Input(Number) {
//     if (isNaN(Number)) {
//       throw new Error("Input harus berupa angka");
//     }

//     return Number;
// }

// try {
//     console.log(Input(78))
// } catch (error) {
//     console.log(`tidak bisa ${error.message}`);
//}


//4.

// function Input(username, password) {
//     if (!username || !password) {
//       throw new Error("password tidak boleh kosong");
//     } 

//     if (username !== "admin" || password !== 1234) {
//       throw new Error("Username dan password salah");
//     }

//     return "password valid";

// }

// try {
//   console.log(Input("admin833",1234));
// } catch (error) {
//     console.log(`perhatiann ${error.message}`);
// }

////////////////////////////////////////////////////////////////////////////
// latihan konsep iterable dan iterator

//1. 

// function createIterator(arr) {
//   let index = 0; // posisi elemen saat ini
//   return {
//     next: function () {
//       if (index < arr.length) {
//         return { value: arr[index++], done: false };
//       } else {
//         return { value: undefined, done: true };
//       }
//     }
//   };
// }

// const myIterator = createIterator([1, 2, 3]);

// console.log(myIterator.next()); // { value: 1, done: false }
// console.log(myIterator.next()); // { value: 2, done: false }
// console.log(myIterator.next()); // { value: 3, done: false }
// console.log(myIterator.next()); // { value: undefined, done: true }


// //2. 


// const angka = [10, 20, 30, 40];
// for (const result of angka) {
//   console.log(result);
// }


// //3. 

// const buah = ["apel", "jeruk", "pisang"];

// const iterator = buah[Symbol.iterator]();

// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());


// //3


// const customIterable = {
//   [Symbol.iterator]() {
//     let i = 1;
//     return {
//       next() {
//         if (i <= 5) {
//           return { value: i++, done: false };
//         }
//         return { done: true };
//       }
//     };
//   }
// };

// for (const num of customIterable) {
//   console.log(num);
// }



//4

// const range = {
//   from: 1,
//   to: 3,
//   [Symbol.iterator]() {
//     let current = this.from;
//     let last = this.to;
//     return {
//       next() {
//         if (current <= last) {
//           return { value: current++, done: false };
//         } else {
//           return { done: true };
//         }
//       }
//     };
//   }
// };

// for (let num of range) {
//   console.log(num); // 1, 2, 3
// }



// class abjad {
//   constructor(start, finish) {
//     this.start = start;
//     this.finish = finish;
//   }

//   [Symbol.iterator](){
//     return{
//       next(){
//         if(this.start <= this.finish){
//           return {value: this.start++, done: false }
//         } else{
//           return { done: true };
//         }
//       }
//     };
//   }
// }

// const Abjad = new abjad();

// for (let huruf of Abjad) {
//   console.log(huruf); // a b c ... z
// }


// class Mobil {
//   constructor(merk, tahun) {
//     this.merk = merk;
//     this.tahun = tahun;
//   }

//   umurMobil(){
//     const setsDay = new Date().getFullYear()
//     console.log(setsDay - this.tahun);
//   }
// }

// const v = new Mobil("Toyota", 2020);
// v.umurMobil()


// class BangunDatar {
//   constructor(nama) {
//     this.nama = nama;
//   }
// }

// class Lingkran extends BangunDatar {
//   constructor(nama, jari2) {
//     super(nama);
//     this.jari = jari2;
//   }
//   luas(){
//     return this.jari **2;
//   }
//   keliling(){
//     return 2 * 3.14 * this.jari;
//   }
// }

// class Persegi extends BangunDatar {
//   constructor(nama,sisi) {
//     super(nama);
//     this.sisi = sisi;
//   }

//   luas(){
//     return this.sisi **2;
//   }
//   keliling(){
//     return 4 * this.sisi;
//   }
// }

// const lings = new Lingkran("lingkaran", 4);
// console.log(lings.keliling())


class BankAccount {

  #saldo = 0;
  constructor(saldoAwal = 0) {
    this.#saldo = saldoAwal;
  }

  // deposit(jumlah){
  //   if (jumlah <= 0) {
  //     console.log("harus lebih dari 0");
  //     return;
  //   } 
    
  //   // else if(Number.isNaN(jumlah)){
  //   //   console.log("kakak");
  //   //   return;
  //   // }

  //   this.#saldo += jumlah
  //   console.log(jumlah);
  //   // return this.#saldo + jumlah;
  
  // }

  deposit(jumlah) {
    if (jumlah <= 0) {
      console.log("Jumlah deposit harus lebih dari 0");
      return;
    }
    this.#saldo += jumlah;
    console.log(`Deposit berhasil: +${jumlah}`);
  }

  withdraw(jumlah){
    return this.#saldo - jumlah;
  }

  cekSaldo(){
    return this.#saldo;
  }

}

let akunBank = new BankAccount()
console.log(akunBank.deposit(4000));