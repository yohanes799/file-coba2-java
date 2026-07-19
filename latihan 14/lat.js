// const x = document.title;
// const v = document.getElementById("output")
// v.append(x)

// const b = document.querySelector("p");
// b.style.color ="#2a7ae2";

// const alts = document.querySelectorAll("img")

// alts.forEach(function (img) {
//     if (!img.hasAttribute('alt')) {
//         img.setAttribute('alt', 'gambar tanpa descripsi')
//     }
// })
// //2. 


//===================================================================================================================


//1
// let wrapper =  document.getElementById("wrapper");
// console.log(wrapper.nodeName);
// console.log(wrapper.nodeType);
// console.log(wrapper.childNodes.length);
// console.log(wrapper.firstChild.nodeName);

// const v = document.querySelector("p");
// console.log(v.hasChildNodes());
// const x = v.hasChildNodes();
// console.log(x

//2. 

// let ul = document.getElementById("list");

// let x = document.createElement("li");
// ul.textContent = "item baru"
// ul.appendChild(x);

// let z = ul.firstChild;
// let new0 = document.createElement("li")
// new0.textContent = "item 0"
// ul.insertBefore(new0,z)


//////////////////////////////////////////////////
// Ambil elemen <ul>

// let list = document.getElementById("list");

// // // 1️⃣ Buat <li> baru "Item Baru" dan tambahkan ke akhir <ul>
// // let newItem = document.createElement("li");
// // newItem.textContent = "Item Baru";
// // list.appendChild(newItem);

// // 2️⃣ Buat <li> baru "Item 0" dan sisipkan sebelum "Item 1"
// let firstItem = list.firstElementChild; // ambil <li> pertama
// let newItem0 = document.createElement("li");
// newItem0.textContent = "Item 0";
// list.insertBefore(newItem0, firstItem);

// let itemss = document.querySelector("li")
// list.removeChild(itemss.after(l))


// // 3️⃣ Hapus "Item 2" dari daftar
// // Kita perlu ambil <li> yang isinya "Item 2"
// let items = list.getElementsByTagName("li");
// for (let i = 0; i < items.length; i++) {
//     if (items[i].textContent === "Item 2") {
//         list.removeChild(items[i]);
//         break; // hentikan loop setelah menghapus
//     }
// }


//3

// const judul = document.getElementById("judul");
// judul.textContent = "welcome";

// let list = document.getElementsByClassName("teks");

// for (let i = 0; i < list.length; i++) {
//     if(list[i].textContent === "Ini paragraf kedua."){
//         list[i].style.color = "blue";
//     }
    
// }


//4

// const add = document.getElementById("daftar")
// const addx = add.firstChild;
// const add2 = document.createElement("li")
// add2.textContent = "Javascript";
// add.insertBefore(add2, addx)

// const v = document.createElement("li")
// v.textContent = "frontend";
// add.insertBefore(v, add2)


// let zd = document.getElementById("buah");
// let xc = zd.getElementsByTagName("li")
// for (let i = 0; i < xc.length; i++) {
//     if (xc[i].textContent === "Pisang") {
//         zd.removeChild(xc[i]);
//     }
// }

// let element = document.createElement("li")
// element.textContent = "mangga";
// zd.replaceChild(element, zd.children[1])


// let el2 = document.createElement("li");
// el2.textContent = "kurma"

// zd.appendChild(el2)

// let v = document.getElementById("container");
// console.log(v.childNodes.length);
// console.log(v.firstChild);
// console.log(v.lastChild);

// let rvc = v.lastElementChild;
// console.log(rvc.parentNode)


// // contoh parent node
// const paragraph = document.getElementById("text");
// console.log(paragraph.parentNode);

// let c = document.getElementById("demo");

// c.textContent = "haiii";