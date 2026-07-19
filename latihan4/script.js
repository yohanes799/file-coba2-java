'use strict'

for(let i = 0; i<= 10; i++){
    console.log(`saya makan ${i} buah apel`);
}

for(let k = 1; k<=10; k++){
    if(k%2 === 0) continue;
        console.log(k);   
}
console.log("=============")
for(let m = 1; m<=10; m++){
    if(m == 5) break;
        console.log(m);   
}

console.log("============");
let c =  0;
while(c <= 5){
    c++;
    console.log(c);
}


// let input;

// while (input !== 0){
//     input = parseInt(prompt("masukkan angka")); 
//     console.log(input);
//}


// let guest;
// guest = parseInt(prompt("masukkan angka"));

// while(guest >= 1 && guest <= 10){

//     console.log(guest);
//     guest++;
//     if( guest == Math.floor(Math.random() * 10) + 1){
//         console.log("anda terpilih");
//     }
   
// }
// Angka rahasia yang harus ditebak (misalnya 7)
// const secretNumber = 7;

// let guess = null;
// let attempts = 0;

// // Perulangan terus berjalan sampai pengguna menebak dengan benar
// while (guess !== secretNumber) {
//   guess = parseInt(prompt("Tebak angka antara 1 sampai 10:"));
//   attempts++;

//   if (guess === secretNumber) {
//     alert(`Selamat! Kamu menebaknya dalam ${attempts} percobaan.`);
//   } else {
//     alert("Tebakan salah. Coba lagi!");
//   }
// }

// const password = "rahasia123";
// let guess = null;
// let attempts = 0;

// while (guess !== password) {
//   guess = prompt("Masukkan password: ");
//   attempts++;
//   if(guess === password){
//     alert(`Selamat! Kamu berhasil menebak password dalam ${attempts} percoba`);
//   } else {
//     alert(`password salah`);
//   }

// }


//////////////////// do while


// let Attention;
// let Answer = null;
// let attempts = 0;
// const choos = "yes";

// do {
//   Attention = prompt("Apakah kamu ingin keluar?");
//   attempts++;
//   if (Attention === choos) {
//     alert(`keluar`);
//   } else {
//     alert(`masih belum keluar`);
//   }

// } while(Answer !== choos)

// let jawaban;

// do {
//   jawaban = prompt("Apakah kamu yakin ingin keluar? (ya/tidak)").toLowerCase();

//   if (jawaban !== "ya" && jawaban !== "tidak") {
//     alert("Jawaban tidak valid. Silakan ketik 'ya' atau 'tidak'.");
//   }
// } while (jawaban !== "ya" && jawaban !== "tidak");

// if (jawaban === "ya") {
//   alert("Program keluar.");
// } else {
//   alert("Kembali ke program utama.");
// }

// let question;
// const Answer = getNumber(0,5);

// do{
//     function getNumber(min, max) {
//         question = prompt("sebutkan angka 1 sampai 5");
//         return Math.floor(Math.random()*(max-min)) + min;
//     }

//     if(question !== Answer){
//         alert("anda salah");
//     }

// } while(question == Answer)

//     if(question === Answer){
//         alert("anda benar");
//     }

// function getNumber(min, max) {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// let question;
// let playAgain

// do {
// const Answer = getNumber(1, 5); // angka acak 1 - 5
//   question = parseInt(prompt("Sebutkan angka dari 1 sampai 5:"));

//   if (question === Answer) {
//     alert("Selamat! Tebakan kamu benar");
//   } else{
//     alert("Coba lagi! Jawaban yang benar adalah " + Answer);
//   }
 
//  playAgain = prompt("Apakah kamu ingin mencoba lagi? (ya/tidak)").toLowerCase();

// } while (playAgain === Answer);

// alert("Terimakasih sudah mau bermain.");


let x = 10;
let y;

y = (x == 10) ? (x*x) : (x*x*x);
console.log(y); // 100
