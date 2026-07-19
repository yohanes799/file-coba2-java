//Construction function

// function Person () {
//     this.firstName = " "; // property di construction function
//     this.lastName = " ";
// }

// const eko = new Person();
// eko.firstName = "Yohan";

// const budi = new Person();

// console.log(eko);

// console.log(budi);


//////////////////////////////////
// methode di constructor function

// function Person () {
//     this.firstName = " "; // property di construction function
//     this.lastName = " ";
//     this.sayHello = function(name){
//         console.log(`my name is ${name}, my name first is ${this.firstName}`);
//     }
// }

// let x =  new Person();
// x.firstName = "zxzxz";
//  console.log(x.sayHello("ccc"))

///////////////////////////////////////

// parameter di construction Function


// function Person (firstName, lastName) {
//     this.firstName = firstName; // property di construction function
//     this.lastName = lastName;
//     this.sayHello = function(name){
//         console.log(`Hello computer ${name}, my name first is ${this.firstName}`);
//     }
// }

// let x =  new Person("Yohanes", "Vincentt");

// //x.sayHello("xzxzz");
// x.sayHello("bababa");

///////////////////////////////////////////////////
// cunstruction inheritance

// function Employee(firstName){
//     this.firstName = firstName;
//     this.sayHello = function(name){
//         console.log(`hello ${name}, myname is ${this.firstName}`);
//     }
// }

// function Manager (firstName, lastName){
//     this.lastName = lastName;
//     Employee.call(this, firstName)
// }

// let z = new Manager("Yohan", "zima");
// console.log(z);

////////////////////// latihan
//1. 

//  function Book(title, author, year) {
//     this.title = title;
//     this.author = author;
//     this.year = year;
//  }

//  const Bok = new Book("Pelangi", "Yohan", 2006);
//  console.log(Bok);
 

//////////////////////////////////////////////////////////////////
// Prototype

// function person(firstName, lastName) {
//     this.x = firstName;
//     this.y = lastName;
//     this.z = function(name){
//         console.log(`hello ${name} my name is ${this.x}`);
//     }
// }

// person.prototype.sayBye = function (){
//     console.log("goodbye");
// }

// person.prototype.run = function (){
//     console.log(`${this.x} is running`)
// }

// let a = new person("Yohanes", "Donz");
// let b = new person("vinzzy", "dimy");

// console.log(a);
// console.log(b); 


///////////////////////////////////////////////////////////////
// Prototype Inheritance
// cara yang salah
// function Employee(name) {
//     this.name = name;
// }

// function Manager(name) {
//     this.name = name;
// }

// Manager.prototype = Employee.prototype; // ini penyebabnya

// Manager.prototype.sayHello = function (name) {
//     console.log(`Hello ${name}, my name is Manager ${this.name}`);
// }

// Employee.prototype.sayHello = function (name){
//     console.log(`Hello ${name} my name is employee ${this.name}`);
// }

// const employe = new Employee("Budi");
// employe.sayHello("joko");

// const manager = new Manager("Eko");
// manager.sayHello("joko");

// cara yang benar

// function Employee(name) {
//     this.name = name;
// }

// function Manager(name) {
//     this.name = name;
// }

// Manager.prototype = Object.create(Employee.prototype);

// Manager.prototype.sayHello = function (name) {
//     console.log(`Hello ${name}, my name is Manager ${this.name}`);
// }

// Employee.prototype.sayHello = function (name){
//     console.log(`Hello ${name} my name is employee ${this.name}`);
// }

// const employe = new Employee("Budi");
// employe.sayHello("joko");

// const manager = new Manager("Eko");
// manager.sayHello("joko");

// console.log(employe);
// console.log(manager);

//////////////////////////////////////////////////////////////////
///CLASS

//1. 
// class Person {
    
// }

// const yohan = new Person();
// console.log(yohan);


// class Person2 {
//     constructor(nama) {
//         this.nama = nama;
//     }

//     exectu(){
//         console.log(`hi this is ${this.nama}`);
//     }
// }

// const vxcv = new Person2("jibo");
// vxcv.exectu();

//2. 

// class Person {
//   constructor(nama, umur) {
//     this.nama = nama;
//     this.umur = umur;
//   }

//   sayHello() {
//     console.log(`Halo, nama saya ${this.nama}`);
//   }
// }

// const orang1 = new Person("Budi", 30);
// orang1.sayHello(); // Output: Halo, nama saya Budi

//3. 

// class X {
//     constructor(Luas) {
//         this.formula = Luas * Luas;
//     }

//     // V() {
//     //      this.formula;
//     // }
// }

// const F = new X(2);
// console.log(F.formula);

//////////////////////////////////////////////////////////
// class inheritance
// class Employee {
//     // constructor(name) {
//     //     this.name = name;
//     // }

//     sayHello(name){
//         console.log(`hello ${name} my name is employee ${this.name}`);
//     }
// }

// class Manager extends Employee {

//     // constructor(name) {
//     //     this.name = name;
//     // }


//     sayHello(name){
//         console.log(`hello ${name} my name is manager ${this.name}`);
//     }
    
// }

// const x  = new Employee();
// x.name = "Budi";
// x.sayHello("Yohan");


// const y  = new Manager();
// y.name = "Budi";
// y.sayHello("Zurnan");

// console.log(x);
// console.log(y);

//2. 

// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   greet() {
//     console.log(`Hello, my name is ${this.name}. I'm ${this.age} years old.`);
//   }
// }


// class Student extends Person {
//   constructor(name, age, major) {
//     super(name, age); // memanggil constructor milik Person
//     this.major = major;
//   }

//   introduce() {
//     console.log(`Hi, I'm ${this.name}, a student majoring in ${this.major}.`);
//   }
// }

// const student1 = new Student("Bob", 22, "Computer Science");
// student1.greet();      // dari class Person
// student1.introduce();  // dari class Student


///////////////////////////////////////////////////////////
// Super


// class Animal {
//   constructor(name) {
//     this.name = name;
//   }

//   speak() {
//     console.log(`${this.name} makes a sound.`);
//   }
// }

// class Dog extends Animal {
//   constructor(name, breed) {
//     super(name); // memanggil constructor kelas Animal
//     this.breed = breed;
//   }

//   speak() {
//     super.speak(); // memanggil method speak() dari kelas Animal
//     console.log(`${this.name} barks.`);
//   }
// }

// const dog = new Dog('Buddy', 'Golden Retriever');
// dog.speak();

// Output:
// Buddy makes a sound.
// Buddy barks.

// class Dog {
//     constructor(name) {
//         this.name = name;
//     }

//     hi(name){
//         console.log(`hi ${name} my ${this.name}`);
//     }
// }

// class Cat {
//     constructor(name, type) {
//         super(name);
        
//     }
// }

// const v = new Dog();
// v.name = "michele";
// v.hi("nino");


/////////////////////////////////////////////////////////
// getter dan setter pada class

// contoh dari gpt

//1. 

// class Person {
//   constructor(name, age) {
//     this._name = name; // konvensi: underscore berarti "private"
//     this._age = age;
//   }

//   // Getter untuk name
//   get name() {
//     return this._name;
//   }

//   // Setter untuk name
//   set name(newName) {
//     if (typeof newName === 'string' && newName.length > 0) {
//       this._name = newName;
//     } else {
//       console.log('Nama tidak valid!');
//     }
//   }

//   // Getter untuk age
//   get age() {
//     return this._age;
//   }

//   // Setter untuk age
//   set age(newAge) {
//     if (newAge > 0) {
//       this._age = newAge;
//     } else {
//       console.log('Umur tidak valid!');
//     }
//   }
// }

// // Penggunaan
// const person = new Person('John', 30);

// console.log(person.name); // John
// person.name = 'Alice';    // Setter dipanggil
// console.log(person.name); // Alice

// person.age = -5;          // Umur tidak valid!
// console.log(person.age);  // 30

//2. 

// class User {
//   #email;

//   constructor(email) {
//     this.#email = email;
//   }

//   get email() {
//     return this.#email;
//   }

//   set email(newEmail) {
//     if (newEmail.includes('@')) {
//       this.#email = newEmail;
//     } else {
//       console.log('Email tidak valid!');
//     }
//   }
// }

// const user = new User('test@example.com');
// console.log(user.email); // test@example.com
// user.email = 'invalid-email'; // Email tidak valid!


/// dari YT

// class Person {
//     constructor(firstName, Lastname) {
//         this.firstName = firstName;
//         this.Lastname = Lastname;
//     }

//     get fullName(){
//         return `${this.firstName} ${this.Lastname}`;
//     }

//     set fullName(value) {
//         const result = value.split(" ");
//         this.firstName = result[0];
//         this.Lastname = result[1];
//     }
// }
// // getter
// const yohan = new Person("Yohanes", "xorn");
// console.log(yohan);
// console.log(yohan.fullName);
// // setter
// Person.fullName = "Vincent cohn";
// console.log(Person.fullName);


//////////////////////////////////////////////////////////////////////////////
//// Public class field

// dari chat gpt

// class Person {
//   // Public field
//   name = 'Anonymous';

//   // Method
//   sayHello() {
//     console.log(`Hello, my name is ${this.name}`);
//   }
// }

// const p = new Person();
// console.log(p.name);     // Output: Anonymous
// p.sayHello();            // Output: Hello, my name is Anonymous


/// dari yt

// class Custmumer {
//       firstName;
//       lastName;
//       balance = 0;

//       constructor(firstName, lastName){
//         this.firstName = firstName;
//         this.lastName = lastName;
//       }

//       sayHello(){

//       }
// }

// const yohan = new Custmumer("Yohan", "dino");
// console.log(yohan);

///////////////////////////////////////////////////////////
/// class Private field

// dari chat gpt


// syntax sederhana 

// class Contoh {
//   #dataRahasia; // ini adalah private field

//   constructor(data) {
//     this.#dataRahasia = data;
//   }

//   ambilDataRahasia() {
//     return this.#dataRahasia;
//   }
// }


/// lengkap

// class AkunBank {
//   #saldo; // private field

//   constructor(saldoAwal) {
//     this.#saldo = saldoAwal;
//   }

//   cekSaldo() {
//     return `Saldo Anda: Rp${this.#saldo}`;
//   }

//   setor(uang) {
//     this.#saldo += uang;
//   }

//   tarik(uang) {
//     if (uang > this.#saldo) {
//       console.log("Saldo tidak cukup!");
//     } else {
//       this.#saldo -= uang;
//     }
//   }
// }

// const akun = new AkunBank(100000);
// console.log(akun.cekSaldo());   // ✅ Saldo Anda: Rp100000

// akun.setor(50000);
// console.log(akun.cekSaldo());   // ✅ Saldo Anda: Rp150000

// akun.tarik(200000);             // ❌ Saldo tidak cukup!

// console.log(akun.#saldo);       // ❌ Error: Private field '#saldo' must be declared in an enclosing class



/////// Dari YT

// class Counter {
//   #counter = 0;

//   increment(){
//      this.#counter++;
//   }

//   decrement(){
//     this.#counter--;
//   }

//   get(){
//     return this.#counter;
//   }
// }

// const counter = new Counter();
// // counter.increment();
// counter.counter = 100;
// counter.#counter = 100; // tidak bisa karena ini private
// console.log(counter.get());

// console.log(counter);

////////////////////////////////////////////////////////////////////////////////////////////////////
/// private methode

//// dari gpt

// class Person {
//   constructor(name) {
//     this.name = name;
//   }

//   // Private method
//   #sayHello() {
//     console.log(`Hello, my name is ${this.name}`);
//   }

//   // Public method
//   introduce() {
//     this.#sayHello(); // OK: dipanggil dari dalam class
//   }
// }

// const p = new Person("Alya");
// p.introduce();    // Output: Hello, my name is Alya
// p.#sayHello();    // ❌ Error: Private field '#sayHello' must be declared in an enclosing class


//// dari Yt

// class Person {
//   say(name) {
//     if(name){
//       this.#sayWithName(name);
//     } else{
//       this.#sayWithoutName;
//     }
//   }

//   #sayWithoutName(){
//     console.log("Hello");
//   }

//   #sayWithName(name){
//       console.log(`hello ${name}`);
//   }
// }

// const yohan = new Person();
// yohan.say("bani");

////////////////////////////////////////////////////////////
// operator instance of pada js

//dari gpt 

//1. 
// function Person(name) {
//   this.name = name;
// }

// const john = new Person("John");

// console.log(john instanceof Person); // true
// console.log(john instanceof Object); // true

//2. 

// class Animal {}
// class Dog extends Animal {}

// const dog = new Dog();

// console.log(dog instanceof Dog);    // true
// console.log(dog instanceof Animal); // true
// console.log(dog instanceof Object); // true


/// dari Yt

// class employee {

// }

// class Manager{

// }

// const budi = new employee();
// const vinz = new Manager();

// console.log(typeof budi);
// console.log(typeof vinz);

// //// operator instance of 
// console.log(budi instanceof employee);
// console.log(vinz instanceof Manager);


////////////////////////////////////////////////////////////////////

// Static class field

// dari chat gpt

// class MyClass {
//   static staticField = "Hello, I'm static!";
// }

// console.log(MyClass.staticField); // Output: Hello, I'm static!

// const obj = new MyClass();
// console.log(obj.staticField); // Output: undefined (karena staticField bukan milik instance)


// // dari yt

// class Configuration {

//     static name = "belajar js dasar";
//     static version = 1.0;
//     static author = "Yohanes";
// }

// const config = new Configuration();
// console.log(config)

// // cara mengaksesnya
// console.log(Configuration.name)


///////////////////////////////////////////////////////////////////
// static methode

// dari gpt

//1. 
// class MathUtils {
//   static add(a, b) {
//     return a + b;
//   }
// }

// // Memanggil static method:
// console.log(MathUtils.add(3, 5));  // Output: 8

// // Tidak bisa dipanggil dari instance:
// const utils = new MathUtils();
// console.log(utils.add(3, 5));  // ❌ Error: utils.add is not a function

//2. 
// class Validator {
//   static isEmail(value) {
//     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
//   }
// }

// console.log(Validator.isEmail("test@example.com"));  // true
// console.log(Validator.isEmail("not-an-email"));      // false


// dari YT

// class MathUtil {
//     static sum(...numbers){
//         let total = 0;
//         for (const number of numbers) {
//             total += number;
//         }
//         return total;
//     }
// }

// const result = MathUtil.sum(1,2,3,4,5);
// console.log(result);

/////////////////////////////////////////////////////////////////////////////
///Error (Throw error)

//dari GPT
//1. 
// function divide(a, b) {
//   if (b === 0) {
//     throw new Error("Tidak bisa dibagi dengan nol!");
//   }
//   return a / b;
// }

// console.log(divide(10, 2)); // 5
// console.log(divide(10, 0)); // ❌ Error: Tidak bisa dibagi dengan nol!


// //2.
// class ValidationError extends Error {
//   constructor(message) {
//     super(message);
//     this.name = "ValidationError";
//   }
// }

// function checkAge(age) {
//   if (age < 18) {
//     throw new ValidationError("Umur harus minimal 18 tahun.");
//   }
//   return true;
// }

// checkAge(16); // ❌ ValidationError: Umur harus minimal 18 tahun.


// //3,
// try {
//   const result = divide(10, 0);
//   console.log(result);
// } catch (error) {
//   console.error("Terjadi error:", error.message);
// }



// // dari YT
// class MathUtil {
//     static sum(...numbers){
//         if (numbers.length === 0) {
//             throw new Error("total parameter harus lebih dari 0");
//         }

//         let result = 0
//         for (const number of numbers) {
//             result += number
//         }

//         return result;
//     }
// }

// console.log(MathUtil.sum());
// console.log("yohan");

// const result = MathUtil.sum(1,2,3,4,5);
// console.log(result);


//////////////////////////////////////////////////////////////////

//// error handling

// dari Chat Gpt

// 1. basic

// try {
//   // Code that might throw an error
//   let result = riskyFunction();
//   console.log(result);
// } catch (error) {
//   // Handle the error
//   console.error("An error occurred:", error.message);
// } finally {
//   // Optional cleanup code
//   console.log("This runs regardless of error.");
// }

// //2. Example with Undefined Function
// try {
//   callNonExistentFunction(); // Will throw ReferenceError
// } catch (err) {
//   console.error("Caught error:", err.name); // ReferenceError
//   console.error("Message:", err.message);
// }

// //3. Throwing Custom Errors

// function divide(a, b) {
//   if (b === 0) {
//     throw new Error("Cannot divide by zero");
//   }
//   return a / b;
// }

// try {
//   console.log(divide(10, 0));
// } catch (err) {
//   console.error("Custom error:", err.message);
// }


//////////////// dari Yt

// class MathUtil {
//     static sum(...numbers){
//         if (numbers.length === 0) {
//             throw new Error("total parameter harus lebih dari 0");
//         }

//         let result = 0
//         for (const number of numbers) {
//             result += number
//         }

//         return result;
//     }
// }

// try {
//     console.log(MathUtil.sum())
//     console.log("yohan")
// } catch (err) {
//     console.log(`terjadi Error : ${err.message}`);
// }

// message merupakan properti bawaan dari class error

///// kata kunci finaaly

// class MathUtil {
//     static sum(...numbers){
//         if (numbers.length === 0) {
//             throw new Error("total parameter harus lebih dari 0");
//         }

//         let result = 0
//         for (const number of numbers) {
//             result += number
//         }

//         return result;
//     }
// }

// try {
//     console.log(MathUtil.sum());
//     console.log("yohan");
// } catch (err) {
//     console.log(`terjadi Error : ${err.message}`);
// } finally {
//     console.log("kode program selesai");
// }


/////////////////////////////////////////////////////////////////////////////////////////////////////////

//CLASS ERROR MANUAL

// class ValidationError extends Error{
//     constructor(message, field) {
//         super(message);
//         this.field = field;

//     }
// }

// class MathUtil {
//     static sum(...numbers){
//         if (numbers.length === 0) {
//             throw new ValidationError("total parameter harus lebih dari 0");
//         }

//         let result = 0
//         for (const number of numbers) {
//             result += number
//         }

//         return result;
//     }
// }


// try {
//     console.log(MathUtil.sum());
//     console.log("yohan");
// } catch (err) {
//    if(err instanceof ValidationError){
//     console.log(`Terjadi error di field ${err.field} dengan error ${err.message}`)
//    } else {
//     console.log(`terjadi error : ${err.message}`)
//    }
// } finally {
//     console.log("kode program selesai");
// }


///////////////////////////////////////////////////////////////////////////////////

//itrable and iterator

// dari gpt

const myIterable = {
  data: [1, 2, 3],
  [Symbol.iterator]() {
    let i = 0;
    const data = this.data;
    return {
      next() {
        if (i < data.length) {
          return { value: data[i++], done: false };
        } else {
          return { done: true };
        }
      }
    };
  }
};

for (const item of myIterable) {
  console.log(item); // 1, 2, 3
}


/// dari Youtube


class CounterIteratorResult {
    constructor(value,done) {
        this.value = value;
        this.done = done;
    }
}

class CounterIterator {
    constructor(value, max) {
        this.value = value;
        this.max = max;
    }

    next(){
        try{
            if (this.value > this.max) {
                return new CounterIteratorResult(this.value, true);
            } else{
                return new CounterIteratorResult(this.value, false);
            }
        }

        finally{
            this.value++;
        }
    }
}

class CounterIterable {
    constructor(value, max) {
        this.value = value;
        this.max = max;
    }

    [Symbol.iterator](){
        return new CounterIterator(this.value,this.max);
    }
}


const counter = new CounterIterable(30,100);
for (const value of counter) {
    console.log(value);
}


// | Aspek  | Iterable                | Iterator                            |
// | ------ | ----------------------- | ----------------------------------- |
// | Bentuk | Objek                   | Objek                               |
// | Method | `Symbol.iterator()`     | `.next()`                           |
// | Tujuan | Dipakai di `for...of`   | Menelusuri item satu per satu       |
// | Contoh | Array, String, Map, Set | Hasil dari `arr[Symbol.iterator]()` |
