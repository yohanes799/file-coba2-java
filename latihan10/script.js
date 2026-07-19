// let data = [15,9,18,7];
// let ydc = 18;
// let hasil;

// console.log(`data ke = ${data.join(' - ')}`);
// console.log(`cari data = ${ydc}`);


// let ss = function() {
//     for( let i = 0; i < data.length; i++){
//         if(data[i] == ydc){
//             console.log(`ditemukan pada indext ke ${i}`);
//         } else{
//             hasil = 'tidak ditemukan pada indext ' + i + hasil; 
//         }
//     }
// }

// latihan studi kasus 2

let arr = ['vincent','tinof','vensa','diana'];
let srcs = 'vensa';
let hasil;

let rand = function(){
    for(let i = 0; i < arr.length; i++){
        if(arr[i] == srcs){
            console.log(`hasil ditemuukan pada indext ke${i}`)
        } else{
            hasil = `hasil tidak ditemukan pada indext ke ${i}`;
        }
    }
}

