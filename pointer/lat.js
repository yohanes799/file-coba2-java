// function sumArray(arr){
//     if(arr.length === 0){
//         return 0;
//     }
//     return arr[0] + sumArray(arr.slice(1));

// }

// console.log(sumArray([1,2,3,4,5])
// )


// function reserveString(str){
//     if(str.length === 0){
//         return "";
//         }
//         return str[str.length - 1] + reserveString(str.slice(0, -1));
// }
//         console.log(reserveString("Hello World"));

// function findMax(arr) {
//     if (arr.length === 1) {
//         return arr[0];
//     }
//     let max = findMax(arr.slice(0, -1));
//     return arr[arr.length - 1] > max ? arr[arr.length - 1] : max;
    
// }

// console.log(findMax([1,2,3,4,5]));

// function x(a, b){
//     if (a === 0 || b === 0) {
//         return 0;
//     } 

//     let result;
//     result = a * b;
//     return result;
// }

// console.log(x(3,4));


// function y(str, char) {
//     if (str.length === 0 ) {
//         return 0;
//     }  

    
//     let count = str[0] === char ? 1 : 0;

//     return count + y(str.slice(1), char);
    
// }

// console.log(y("ayam","a"));

// function isPalindrome(str) {
//     if (str.length === 0) {
//         return 0;
//     }

//     // let first = str[0];
//     // let last = str[str.length - 1];
//     // if (first === last) {
//     //     return 1 + isPalindrome(str.slice(1, -1));
//     // }

//     // let result = str[0] === str[str.length - 1] ? 1 : 0;
//     // return result + isPalindrome(str.slice(1, -1));

//     let check = str[0] === str[str.length - 1] ? 1 : 0;
//     return check + isPalindrome(str.slice(1, -1));

// }

// console.log(isPalindrome("katak"));

// function countOdd(arr) {
//     if (arr.length === 0) {
//         return 0;
//     }

//     let chechk = (arr[0] % 2 !== 0) ? 1 : 0;

//     return chechk + countOdd(arr.slice(1));

    
// }

// console.log(countOdd([1, 2, 3, 4, 5]));

// function getArrayDepth(obj) {
//     if (Array.isArray(obj)) return 1 + Math.max(...obj.map(t => getArrayDepth(t)))
//     else return 0
// }


// console.log(getArrayDepth([1,2,[3,4,[5,6],7,[8,[9,91]],10],11,12]))
// console.log(getArrayDepth([1,[1]]))


///////// latihan aRROW FUNCTION

// // 1.
// let sayHello = (name) => {
//   return "Hello, " + name + "!";
// }

// // 2. 

// let coversation = (greet) => console.log(`hai ${greet}`);

// coversation("selamat pagi");

// //3.

// let multipy = (x, y) => x*y;

// console.log(multipy(3,4));

// //4.

// const numbers = [1, 2, 3, 4, 5];
// const numbers2 = numbers.map( (num) => {
//         return num * num;
// })

// console.log(numbers2);

// //5. 

// let x = (isEvent) => {
//     if(isEvent % 2 === 0){
//         return true;
//     }else{
//         return false;
//     }
// }

// console.log(x(2));

// latihan closure

//1.  
// function buatCounter() {
//   // Buat variabel hitung di sini
//   let hitung = 0;

//   // Kembalikan fungsi yang menambahkan hitung
//   return function () {
//     // Tambahkan dan kembalikan hitung
//     hitung++;
//     return hitung;
// };
// }

// const counter = buatCounter(2);
// console.log(counter(1)); // 1
// console.log(counter(2)); // 2
// console.log(counter(3)); // 3

//2. 
// function buatCounter(angkaAwal) {
//   let hitung = angkaAwal;

//   return function() {
//     // Tambah dan return hitung
//     hitung++;
//     return hitung ++;
//   };
// }


// const counter = buatCounter(10);

// console.log(counter(2)); // 11
// console.log(counter()); // 12
// console.log(counter()); // 13


// function x(y){
//     let z = y;

//     function a (){
//         return z++;
//     }
//     function b() {
//         return z;
//     }

//     function c() {
//         return z = y;
//     }

// }

////////////// object methode

// const user = {
//     username : "Yohan",
//     pasword : 12345,
//     login(username, pasword) {
//       if(username === user.username && pasword === user.pasword){
//           alert(`login berhasil`);
//       } else{
//         alert(`login gagal`);
//       }
//     }
// }


// user.login("Yoan",12345);


////// lathian this

//1. 
// const obj = {
//    nama : "zidan",
//    perkenalan(){
//       console.log(" halo nama saya " + this.nama)
//    }
// }

// obj.perkenalan();

// //2.

// function Orang(nama, usia) {
//   // Tulis kodenya di sini
//   this.name = nama;
//   this.umue = usia;

// }

// const orang1 = new Orang("Dina", 25);
// orang1.info(console.log("Nama saya " + orang1.name + "usia saya " + orang1.umue))// Output: Saya Dina, usia 25 tahun.

///////////// latihan getter dan setter

//1. 
const mahasiswa = {
   nama : "Budi",

   get name(){
      return this.nama;
   }
}

console.log(mahasiswa.name);

//2. 

class mahasiswa2  {
   constructi(name2){
      this.x = name2;
   }

   get full(){
      return this.x;
   }
}

let namex = new mahasiswa2("Yohanes");
console.log(namex.full);