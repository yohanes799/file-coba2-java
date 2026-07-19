// let mhs = {
//     nama: "Rahmad",
//     addresh : {
//         alamat : "Jl. Raya",
//     },
//     nohp: "0812345678"
// };

// let mhs2 = {
//     nama : "Rahmad"
// };

// console.log(mhs.addresh?.alamat);
// console.log(mhs2.addresh?.alamat);


// const person = {
//     adr : {
        
//     }
// }

// console.log(person?.adr?.alamat);  




// const nilai = 79;

// const ucapan = nilai >= 80 || nilai <= 40 ? "Lulus" :"semangat" : "Tidak Lulus";


///////////////// falsey dan truthty

// let data = '2';

// if (data) {
//     console.log("true");
// } else {
//     console.log("false");
// }



////////// break and continue
// for (let i = 0; i <= 100; i++) {

//     if (i%2 == 0) {
//         continue;
//     }
//     document.writeln(`perulangan bilangan ${i} <br>`);

// }


// let counter = 1;
// while (true) { 

//     document.writeln(`PERULANGAN KE ${  counter} <br>`);
//     counter++;
    
//     if (counter > 10) {
//         break;
//     }
// }




/////////////////////////////////////////////////////////////////////

// label


// 1.)
// loopi:
// for (let i = 0; i < 100; i++) { 
//     loopj:
//     for (let j = 0; j < 10; j++) {
//         console.info(`${i} - ${j}`)
//     }
// }

// 2.)

// loopi:
// for (let i = 0; i < 10; i++) { 
//     loopj:
//     for (let j = 0; j < 100; j++) {
//         if(j > 10) {
//              loopi;
//         }
//         console.info(`${i} - ${j}`)
//     }
// }

/////////////////////////////////////////////////////
// for In

// const person = {
//     firstName : 'John',
//     middleName : 'derrick',
//     lastName : 'Doe'
// };

// for (const property in person) {
//     console.log(`${property} : ${person[property]}`)
// };


// for of

// const name = ["yohan", "john", "derrick"];

//1. 
// for (const item of name) {
//     console.log(item)
//     }

//2. menampilkan setiap kata

// const name2 = "Yohanes Christiano";

// for (const element of name2) {
//     console.log( element)
// }


// //////////////////////////////////////////// 
// // with statment
// const alamat = {
//     "alamat1" : "Jl. Raya No. 1",
//     "alamat2" : "Jl. Raya No. 2",
//     "alamat3" : "Jl. Raya No. 3",
// }

// // without withstatment

// console.log(alamat.alamat1);
// console.log(alamat.alamat2);
// console.log(alamat.alamat3);


// //// with with statement
// with (alamat) {
//     console.log(alamat1);
//     console.log(alamat2);
//     console.log(alamat3);
//     }


//////////////////////////////////////////////////////////
//function return Value

// function sayHello(firstName, lastName) {
//     const say = `hello ${firstName} ${lastName}`;
//     return say;
// }

// const del = sayHello("yohan", "christiano");
// console.log(del);


// 2. 

// function getFinal(value) {
//     if (value > 90){
//         return "A";
//     } else if (value > 80) {
//         return "B";
//         } else if (value > 70) {
//             return "C";
//             } else {   
//                 return "D";
//                 }
// }

// const finalstty = getFinal(85);
// console.log(finalstty);

//3. 

// function isContain(array, searchValue) {
//     for (const element of array) {
//         if (element === searchValue) {
//             return true;
//         }
//     }
//     return false;
// }

// const array = [1, 2, 3, 4, 5];
// const searchValue = 3;
// const result = isContain(array, searchValue);
// console.log(result);


//////////////////////////////////////////////////////
// optional parameter
//di javascript parameter bersifat optional


// function sayHello(firstName, middleName, lastName) {
//     console.log(firstName);
//     console.log(middleName);
//     console.log(lastName);
// }

// sayHello();
// sayHello("yohanes");


// default parameter

// function register(name, gender = "unknown") {
//     console.log(name);
//     console.log(gender);
// }

// register();
// register("jojo");
// register("eko",undefined);
// register("jiko",null);


//////////////////////////////////
//rest parameter

// function sum(name , ...numbers) {
//     let total = 0;
//     for (const items of numbers) {
//         total += items;
//     }
//     console.log(`total ${name} is ${total}`);
// }

// sum("orange", 10, 20, 30, 40)

// // spread syntax

// const values = [10,20,30,40,50];
// sum("test", ...values);


//////////////////////////////////////////////
//function sebagai value

// 1. 
// function sayHello(name){
//     console.log(`heloo ${name}`);
// }

// // let say = sayHello;
//  sayHello("yohanes");

// const say = sayHello;

// say("sofi");

// // function di parameter

// function giveName(callBack) {
//     callBack("ekoo");
// }

// giveName(sayHello);
// giveName(say);


//2. 
// function nums(a,b) {
//     rumus = a + b;
//     return rumus;
// }

// let g = nums;
// console.log(g(10,20));


/////////////////////////////////////////
// function anonymus

// let say = function(name){
//     console.log(`hello ${name}`);
//     }

// say("zakky");

// anontymus function di parameter

// function giveName(callBack) {
//     callBack("josu");
// }

// giveName(function (name) {
//     console.log(`hello ${name}`);
// })


/////////////////////////////////////

// function dalam function

// function outer() {
//     function inner(){
//         console.log("ini inner");
//     }

//     inner();
// }

// outer();



////////////////////////////////////////
// scope

// global scope
// let conter = 0;

// function hitOne() {
//      conter++;
// }

// // function other() {
    
// // }

// hitOne();
// hitOne();
// hitOne();

// console.log(conter);

// // local scope

// function first() {
//     let variabelFirst = "first";
// }

 //console.log(variabelFirst); // error karena variabelFirst hanya bisa diakses di
// dalam function first

// nested function scope

// function first2(){
//     let variabelFirst = "first";

//     function firstNested() {
//         console.log(variabelFirst);
//         //const variabelNested = "nested";
//     }

//     firstNested();
//    // console.log(variabelNested);// error
// }

// first2();


//////////////////////////////////////////////////
// recursive Function

// factorial loop
//  function factorialLoop(n) {
//     let result = 1;
//          for (let i = 1; i <= n; i++) {
//             result *= i;
//     }
//     return result;
// }


//console.log(factorialLoop(5));

// factorial recursive

// function factorialRecursive(value) {
//     if (value === 1) {
//         return 1;
//     } else {
//         return value * factorialRecursive(value - 1);
//     }
// }
// console.log(factorialRecursive(7));


/////////////////////////////////////////////
// function generator

// function* createNames(){
//     //yield dalam function generator sama seperti return
//     yield "yohan";
//     yield "xoxo";
//     yield "olshi";
// }

// // cara memanggilnya yaitu menggumnakan for of

// const names = createNames();
// for (const name of names) {
//     console.log(name);
// }

// lebih kompleks

// function* buatGanjil(value){
//     for (let i = 1; i < value; i++) {
//         if (i % 2 === 1) {
//             yield i;
//         }
        
//     }
// }

// const nums = buatGanjil(100);

// for (const number of nums) {
//     console.log(number);
// }


///////////////////////////////////////////////////
// Arrow Function


// dari gpt
// 1. No parameters
// const greet = () => console.log("Hello!");

// // 2. One parameter (no need for parentheses)
// const square = x => x * x;

// // 3. Multiple parameters
// const multiply = (a, b) => a * b;

// // 4. With block body (requires return keyword)
// const divide = (a, b) => {
//   return a / b;
// };



// dari yt

// const hello = (name) => {
//     const say = `hello ${name}`;
//     console.log(say);
// }

// hello("Yohan");


// // arrow function tanpa block digunakan untuk function sederhana misal 1 baris

// const say2 = (name) => console.log(`hello ${name}`);

// say2("zurnan");

// /// arrow function return value
// // jika menggunkan block function wajib menggunakan return kecuali hanya sebaris saja


// // without block function " {}"
// const sum = (first, second) => first + second;

// console.log(sum(2, 2));

// // with block function " {}"

// const sum1 = (x , y) => {
//     return x + y;
// }

// console.log(sum1(3,4));

// // arow function tanpa kurung parameter

// function give2(callBack){
//     callBack("xorn");
// }

// give2((name) => console.log(`hello ${name}`));


////////////////////////////////////////////////////
// closure

// function createAdder(value){
//     const onner = "eko";

//     function add(param) {
//         console.log(onner);
//         return value + param;
//     }

//     return add;
// }

// const addTwo = createAdder(2);
// console.log(addTwo(10));


///////////////////////////////////////////////////

//object methode

//1.
// const person = {
//     name: "yohan",
//     sayHello : function (name) {
//         alert(`hello ${name}`)
//     }
// }

// person.sayHello("dimas");

//2.
// const person2 = {
//     name : "vincent"
// }

// person2.sayPerson = function(name){
//     alert(`hahaha namaku ${name}`);
// }

// person2.sayPerson("aloooww");

////////////////////////////////////////////////////

// kata kunci this

// //1.
// console.log(this);

// //2.

// function sample() {
//     console.log(this);
// }
// sample();

// //3. 

// function inner() {
    
//     function ins() {
//         console.log(this);
//     }

//     ins();
// }

// inner();

// //3.

// const personn = {
//     name : "louis",
//     sayHello : function(name){
//         console.log(this);
//     }
// }

// personn.sayHello("jico");


/////////////////////////////////////
// Arrow Function di object methode

// const person = {
//     name : "yohan",
//     sayHello : (name) => {
//         console.log(`heloo ${name}`);
//     }
// }
// person.sayHello("jino");

///////////////////////////////////////
// getter dan setter

// const person = {
//     firstname : "yoahnes",
//     lastName : "vinchgh",
//     get fullName(){  //  getter
//         return `${this.firstname} ${this.lastName}`;
//     },

//     set fullName(value){ // setter
//         const array = value.split(" ");
//         this.firstname = array[0];
//         this.lastName = array[1];
//     }
// }

// person.fullName = "Yohanes Christiano";
// console.table(person);

// person.fullName = "Dino Christiano";
// console.table(person);

// person.fullName = "Tenzo Christiano";
// console.table(person);

// getter

// const person = {
//     firstname : "yoahnes",
//     lastName : "vinchgh",
//     get fullName(){  // 
//         return `${this.firstname} ${this.lastName}`
//     }
// }



//console.log(person.fullName);

// setter
// dalam setter harus mempunyai minimal 1 parameter

//2. 
// const user = {
//   firstName: "John",
//   lastName: "Doe",
//   set fullName(name) {
//     const parts = name.split(" ");
//     this.firstName = parts[0];
//     this.lastName = parts[1];
//   }
// };

// user.fullName = "Jane Smith";

// console.log(user.firstName); // Jane
// console.log(user.lastName);  // Smith


///////////////////////////////////////////
// Destructuring

// const namez = ["Yohanes", "Alfi", "Kinaf", "fina", "vreyn"];

// const [firstName, middleName, lastName, ...other] = namez;

// console.log(firstName);
// console.log(middleName);
// console.log(lastName);
// console.log(...other);


// Mengambil Data di Object

// const person = {
//     firstName : "Time",
//     lastName : "Tifenz",
//     address : {
//         street : "jalan sobi",
//         city : "Enncy",
//         country : "New zelland"
//     },
//     hobby : "game"
// }

// //const {firstName, lastName, address, ...other} = person;

// // console.log(firstName);
// // console.log(address.city);

// //////////// destructuring object

// const {firstName, lastName, address : {street, city,country}, ...other} = person;
// console.log(city);
// console.log(street);
// console.log(country);


/// Destruction Function di parameter (1)

//1. 
// function displayPerson(person) {
//     console.log(person.firstName);
//     console.log(person.lastName);
// }

//2. 
// function displayPerson(firstName, LastName){
//     console.log(person.firstName);
//     console.log(person.lastName);
// }

// const person = {
//     firstName : "Yohanzz",
//     lastName : "Tiano"
// }

// displayPerson(person);

///// Destruction Function di parameter (2)

// function sum([first, seccond]){
//     return first + seccond;
// }

// console.log(sum([1,2]));


// const names = ["Yohan"];
// const [firstName, middleName, lastName] = names;

// console.log(firstName);
// console.log(middleName);



////////////////////////////////////////
//Strict Mode

// adalah sebuah fitur yang digunakan pada javascript untuk menjalankan kode dengan 
// mode yang lebih ketat. strict mode ini biasanya digunakan dalam project skala besar

// function useStrictMode() {
//     'use strict' // strict mode
//     const person = {
//         firstName : "Yohan",
//     }

//     with(person){
//         console.log(firstName);
        
//     }
// }

// useStrictMode();



//////////////////////////////////////////
// Debugger

// function createFullName(firstName,middleName,lastName) {
    
//     const fullName = `${firstName} ${lastName} ${lastName}`;
//     return fullName;
// }

// const name = createFullName("Yohanes", "Vonzy","vrexx");
// console.log(name);

// function sum(...numbers) {
//     debugger;
//     let total = 0;
//     for (const number of numbers) {
//         total += number;
//     }
//     return total;
// }

// console.log(sum(1,1,1,1,));


