// const input = "123456";
// const number = Number(input);

// console.log(typeof input);
// console.log(typeof number);
// console.log(number);

// console.log(Number("salah"));

// console.log(Number.MIN_VALUE);
// console.log(Number.MAX_VALUE);
// console.log(Number.MAX_SAFE_INTEGER);
// console.log(Number.MIN_SAFE_INTEGER);

// const data = Number("vincent");
// console.log(Number.isInteger(data));
// console.log(Number.isNaN(data));

// const value = Number(12345);
// console.log(value.toString(2));
// console.log(value.toLocaleString("id-ID"))




/// ====================================================================================================================///
//String


// let names = "Vincent Kurniawan";
// console.log(names.length);
// console.log(names.toLowerCase());
// console.log(names.toUpperCase());
// console.log(names.split(" "));

// const input = "    input data    "
// console.log(input.trim())
// console.log(input)

/// ====================================================================================================================///

// Array

// const arrays = ["yohan", "dani", "virza"]

// arrays.push("xorn")
// console.log(arrays)

// let v = [1,2,3,4,5,6,7]

// for (let i = 0; i < v.length; i++) {
//     if (v[i]%2 == 1) {
//         console.log(v[i])
//     }
    
// }

// let z = [
//     data = {
//         domisili : "cikande",
//         kecamatan : "pamulang"
//     },

//     hewan = {
//         darat : "iuan",
//         udara : "vabas"
//     }
// ]

// console.log(data.domisili)




/// array loop 

// const array = ["dika", "bina", "suika"];

// array.forEach(function (value, index) {
//     console.log(`${index} : ${value}`);
// })

// array.forEach((value,index) => console.log(`${index} : ${value}`));
// array.forEach(value => console.log(value));



/////////// array queque

// let ar = ["v","z","b","a","l"];

// console.log(ar.shift());
// console.log(ar.shift());
// //console.log(ar);


// // array stack

// let ars = ["v","z","b","a","l"]

// ars.push("x");

// console.log(ars);

// ars.pop();

// console.log(ars);


//array search

// const source = [1,2,3,4,5,30,7,8,9];

// console.log(source.find(value => value > 5));
// console.log(source.findIndex(value => value > 2));
// console.log(source.includes(7));
// console.log(source.indexOf(7));
// console.log(source.lastIndexOf(5))

/// array filter

// const v = [1,2,3,4,5,6,7,8,9,10];

// console.log(v.filter(value => value % 2 === 1));
// console.log(v.filter(value => value % 2 === 0));

//array search/ itterations

// const names = "Yohanes Virza".split(" ");
// console.log(names.map(value => value.toUpperCase()));

// const numsx = [1,2,3,4,5,6,7,8,9,10];
// // console.log(numsx.reduce((result, value) => result + value));
// // console.log(numsx.reduceRight((result, value) => result + value));

// function x(r,v) {
//     return r + v;
// }

// function HAS(){
//     return numsx.reduce(x);
// }

// const hasil = HAS();
// console.log(hasil)


/// ====================================================================================================================///

//object 

// object freeze dan seal

// freeze

// dari gpt 

//1. 
// const person = {
//   name: "Alice",
//   age: 30
// };

// Object.freeze(person);

// person.age = 40;        // ❌ Tidak berubah
// person.city = "Tokyo";  // ❌ Tidak ditambahkan
// delete person.name;     // ❌ Tidak terhapus

// console.log(person);    // { name: "Alice", age: 30 }


//2. 
// const user = {
//   name: "Bob",
//   address: {
//     city: "NYC"
//   }
// };

// Object.freeze(user);
// user.address.city = "LA";  // ✅ Masih bisa berubah

// console.log(user.address.city); // "LA"


// seal

// const book = {
//   title: "JavaScript",
//   pages: 400
// };

// Object.seal(book);

// book.pages = 500;       // ✅ Bisa diubah
// book.author = "John";   // ❌ Tidak bisa ditambahkan
// delete book.title;      // ❌ Tidak bisa dihapus

// console.log(book); // { title: "JavaScript", pages: 500 }

/// dari Yt

// const person = {
//     firstName : "jojo",
//     lastName : "vinzo"
// }

// // Object.freeze(person);
// Object.seal(person);

// person.firstName = "fiosan";
// delete person.lastName;

// console.log(person)


/// ====================================================================================================================///
// Object assign

// dari gpt

//1. 
// const target = { a: 1 };
// const source = { b: 2, c: 3 };

// const result = Object.assign(target, source);

// console.log(result); // { a: 1, b: 2, c: 3 }


//2.

// const target = { a: 1, b: 2 };
// const source = { b: 4, c: 5 };

// Object.assign(target, source);
// console.log(target); // { a: 1, b: 4, c: 5 }

//3.

// const original = { a: 1, b: 2 };
// const copy = Object.assign({}, original);  --> untuk tanda {} kosong ini digunakan untuk membuat sebagai target untuk hasil salinan

// kenapa digunakan tanda {} ??? --> Kita gunakan {} supaya hasil salinannya tidak mengubah objek asli (original), melainkan menyalin ke objek baru yang kosong
// console.log(copy); // { a: 1, b: 2 }


// dari YT

// const target = {
//     firstName :" vincent"
// };
// const source = {lastname : "frexs"};

// Object.assign(target, source);
// console.log(target);
// console.log(source);


/// ====================================================================================================================///
// object Property Name & value

// dari GPt

// Struktur Dasar

// const person = {
//   name: "Alice",       // name = property name (key), "Alice" = value
//   age: 30,
//   isStudent: false
// };


// 1. Gunakan Object.keys() untuk ambil semua nama (keys)
// const keys = Object.keys(person);
// console.log(keys); // ["name", "age", "isStudent"]

// // 2. Gunakan Object.values() untuk ambil semua nilai
// const values = Object.values(person);
// console.log(values); // ["Alice", 30, false]

// //3. Gunakan Object.entries() untuk ambil nama dan nilai sebagai pasangan
// const entries = Object.entries(person);
// console.log(entries);
// // [ ["name", "Alice"], ["age", 30], ["isStudent", false] ]

// // ber;laku juga pada itterasi
// for (const [key, value] of Object.entries(person)) {
//   console.log(`${key}: ${value}`);
// }

// 4. Dynamic property

// const prop = "city";
// const person = {
//   [prop]: "Jakarta"
// };

// console.log(person); // { city: "Jakarta" }

// dari yt

// const person = {
//     name : "dika",
//     umur : 15,
//     alamat : "suka asih",
//     hobi : {
//         game : "ml",
//         baca_buku : {
//             sad : "malam"
//         }
//     }
// };

// console.log(Object.values(person));
// console.log(Object.getOwnPropertyNames(person));


/// ====================================================================================================================///

// JSON

// dari gpt

//1. 
// const obj = { nama: "Andi", umur: 25 };
// const jsonStr = JSON.stringify(obj);
// console.log(jsonStr); // "{"nama":"Andi","umur":25}"

// //2. 
// const jsonStr = '{"nama":"Andi","umur":25}';
// const obj = JSON.parse(jsonStr);
// console.log(obj.nama); // "Andi"


//3. Menggunakan JSON untuk Simpan Data di localStorage

// const user = { nama: "Andi", umur: 25 };

// // simpan ke localStorage
// localStorage.setItem("user", JSON.stringify(user));

// // ambil kembali
// const dataUser = JSON.parse(localStorage.getItem("user"));
// console.log(dataUser.nama); // "Andi"

// //4. Menangani Error saat Parsing
// try {
//   const data = JSON.parse('{"nama":"Andi", "umur":}');
// } catch (error) {
//   console.error("JSON tidak valid:", error.message);
// }



//dari Yt

const Person = {
    firsName : "jojo",
    lastName : "tocv",
    addres : {
        country : "Indo",
        city : "depok"
    },
    hobiie : [
        "coding","game","readBook"
    ]
}

const result = JSON.stringify(Person);
console.log(result);

