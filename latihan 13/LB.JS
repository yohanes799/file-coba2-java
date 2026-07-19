// function convertToNumber(str) {
//     return Number(str);
// }

// console.log(convertToNumber("123")); // Output: 123
// console.log(convertToNumber("abc")); // Output: NaN

//2.

// function Srinx(str) {
//     return Number(str)
// }

//3.

// let str = "123.45";
// let num = parseFloat(str);
// console.log(num);

// function isInteger(n){
//     if (Number(parseInt(n))) {
//         return ;
//     } else {
//         return false;
//     }
// }

// console.log(isInteger(10.8));

//4. 
// let str = "1,234.56";

// // Soal: Ubah string di atas menjadi angka JavaScript

// let num = N

// console.log(num); // Expected output: 1234.56


//5. 

// let value = 5.6789;

// // Soal: Bulatkan angka ke 2 desimal, lalu tampilkan hasilnya
// let rounded = value.toFixed(2);

// console.log(rounded); // Expected output: 5.68


////////////////////////////////////////////////////////////////

// latihan array

//1. 
// function x(arr) {
//   return Math.max(...arr)
// }

// const ars = [1,2,3,4]
// const result = x(ars)
// console.log(result);

//2.

// let y = [1,2,3,4,5];

// console.log(y.reduce((value,result) => value+ result));

//3.

// let buah = ["apel", "jeruk", "pisang", "mangga"];

// console.log(buah);
// console.log(buah[1]);
// console.log(buah.push("semangka"));
// console.log(buah);
// console.log(buah.pop("semangka"));
// console.log(buah);


// const angka = [2, 4, 6, 8, 10];

// for (let i = 0; i < angka.length; i++) {
//     // angka[i];
//     // console.log(angka[i]);
//     const result = angka[i];
//     console.log(result);
// }

// let arx = [ p1 = {nama : "yohan", umur : 19}, p2 = {nama : "vincent", umur : 18,}, p3 = {nama : "darkness", umur : 17}];

// for (const v of arx) {
//     console.log(v.nama)
// }

///////////////////////////////////////////////////////////////////////////////////////////
// OBJEK

//1.

// const person = {
//   name: "Ali",
//   age: 30
// };

// Object.freeze(person);

// person.age = 35;           // Coba ubah nilai properti
// person.city = "Jakarta";   // Coba tambah properti baru
// delete person.name;        // Coba hapus properti

// console.log(person);



//2. 
// function deepFreeze(obj) {
//   Object.getOwnPropertyNames(obj).forEach(function(prop) {
//     if (typeof obj[prop] === 'object' && obj[prop] !== null) {
//       deepFreeze(obj[prop]);
//     }
//   });
//   return Object.freeze(obj);
// }

// // Contoh:
// const config = {
//   ui: {
//     theme: "light",
//     vb : "binatang"
//   },
//   version: 1
// };

// deepFreeze(config);
// config.ui.theme = "dark"; // Seharusnya tidak bisa berubah
// config.ui.vb = "asuu";
// console.log(config.ui.vb); // Tetap "light"

//////////////////////////////////////////////////////////////////////////////

// Latihan JSON

// dari GPT


//1.
const jsonString = '{"nama":"Alya", "umur":25, "kota":"Bandung"}';

const result = JSON.parse(jsonString);
console.log(result);


//2. Menggunakan JSON untuk Simpan Data di localStorage


const user = { nama: "Andi", umur: 25 };

// simpan ke localStorage
localStorage.setItem("user", JSON.stringify(user));

// ambil kembali
const dataUser = JSON.parse(localStorage.getItem("user"));
console.log(dataUser.nama); // "Andi"

//3. Menangani Error saat Parsing
try {
  const data = JSON.parse('{"nama":"Andi", "umur":}');
} catch (error) {
  console.error("JSON tidak valid:", error.message);
}


/// dari yt


