let Arays = ['uikan','ayam','bebek','sapi'];
Arays[3] = 'kingkong';
console.log(Arays[2]);
console.log(Arays[3]);

// sort
let x = ['ikan','anjing',1,2];
console.log(x.sort());

let  y = [1,2,3,4,5];
console.log(y.reverse());

const v = ["Amoba", "Buaya", "Zebra", "Harimau","Cacing"];
const hasil = v.toSorted();
console.log(hasil);

let makan = ['ikan','ayam','bebek'];
makan.push('sapi');
makan.unshift('kera');
makan.shift();
console.log(makan);


let minum = ['air','moke','tuak','arak','vodka','whisky'];
minum.splice(2,1,'kopi','teh','susu');

for (let i = 0; i < minum.length; i++) {
    const element = minum[i];
    console.log(element);
}


// studi kassus

let nilaiSiswa = [90, 80, 70, 60, 50];

let nilaiRata = nilaiSiswa / nilaiSiswa.length;
console.log(nilaiRata);

// menghitung rata - rata

// let rata2 = nilaiSiswa.reduce((a,b,c) => a + b + c, 0) / nilaiSiswa.length;
// console.log(rata2);