// // console.log(document)

// console.log(document.children);
// console.log(document.documentElement);


// console.log(document.title);
// console.log(document.body);
// console.log(document.head);

// document.body.style.backgroundColor = "#4cd1d1"
// console.log(document.URL);


// console.log(document.forms);  // semua form di halaman
// console.log(document.links);  // semua link (<a>)
// console.log(document.images); // semua gambar (<img>)
// document.write("<h1>Hello World</h1>");


// const firstParagraph = document.querySelector("p"); // elemen <p> pertama
// const allParagraphs = document.querySelectorAll("p"); // semua <p>

// console.log(document.readyState);


// const box = document.getElementById("box");
//   const attr = document.createAttribute("class");
//   attr.value = "merah";
//   box.setAttributeNode(attr); // menambahkan atribut keelemen


//   if (document.hasFocus()) {
//   console.log("Halaman sedang aktif");
// } else {
//   console.log("Halaman tidak aktif");
// }


// document.addEventListener("click", (e) => {
//   const elem = document.elementFromPoint(e.clientX, e.clientY);
//   console.log("Kamu klik:", elem.tagName);
// });


// if (document.queryCommandSupported("copy")) {
//   document.execCommand("copy");
// }


// const radios = document.getElementsByName("gender");
//   console.log(radios.length); // 2

//    const list = document.getElementById("list");
//   const item = list.querySelector("li");
//   list.removeChild(item); // hapus <li> pertama

//=========================================================================================================================================================================

// BELAJAR NODE

// node property
// dari YT

// const  menu = document.getElementById("menu");
// console.log(menu);
// console.log(menu.childNodes)

// const second = document.getElementById("second");
// console.log(second);
// console.log(second.textContent);
// console.log(second.previousSibling.previousSibling);
// console.log(second.nextSibling.nextSibling);


// // dari GPT

// let div = document.getElementById("kontainer");

// console.log(div.nodeName);     // "DIV"
// console.log(div.nodeType);     // 1 (ELEMENT_NODE)
// console.log(div.firstChild);   // #text (karena spasi/enter di dalam div)
// console.log(div.childNodes);   // NodeList dari semua anak (termasuk text dan <p>)
// console.log(div.children);     // HTMLCollection hanya elemen anak (<p>)
// console.log(div.firstElementChild.nodeName); // "P"
// console.log(div.firstElementChild.textContent); // "Halo Dunia"


// - childNodes termasuk text node (misalnya spasi atau enter di antara elemen).
// - Gunakan children kalau kamu hanya mau elemen HTML saja.
// - textContent mengembalikan semua teks di dalam elemen (termasuk anaknya).
// - innerHTML mengembalikan isi HTML dari elemen dalam bentuk string.


// node methode

// let kontainer = document.getElementById("kontainer");

// // 1. Membuat elemen baru
// let newPara = document.createElement("p");
// newPara.textContent = "Ini paragraf baru";

// // 2. Menambahkan anak baru
// kontainer.appendChild(newPara); 
// // Sekarang div punya 2 <p>

// // 3. Menyisipkan sebelum node tertentu
// let firstPara = kontainer.firstElementChild;
// let insertedPara = document.createElement("p");
// insertedPara.textContent = "Ini paragraf disisipkan";
// kontainer.insertBefore(insertedPara, firstPara);

// // 4. Menghapus node
// let paraToRemove = kontainer.lastElementChild;
// kontainer.removeChild(paraToRemove);

// // 5. Mengganti node
// let replacementPara = document.createElement("p");
// replacementPara.textContent = "Paragraf pengganti";
// kontainer.replaceChild(replacementPara, firstPara);

// // 6. Mengkloning node
// let cloned = replacementPara.cloneNode(true);
// kontainer.appendChild(cloned);


// - Semua metode bekerja di tree DOM, jadi manipulasi node langsung terlihat di halaman.
// - cloneNode(true) = clone node + semua anaknya, cloneNode(false) = clone node saja.
// - Untuk manipulasi hanya teks, cukup pakai textContent.
// - Node yang sudah ada di DOM jika dipindahkan dengan appendChild atau insertBefore akan otomatis dipindahkan, bukan digandakan.


//////////////////////////////////////////////

// BELAJAR ELEMENT

// DARI GPT

// | Property             | Kegunaan                   | Contoh                                    |
// | -------------------- | -------------------------- | ----------------------------------------- |
// | `innerHTML`          | Mengambil/ubah isi HTML    | `elemen.innerHTML = "<b>Teks</b>"`        |
// | `textContent`        | Hanya teks (tanpa tag)     | `elemen.textContent = "Teks biasa"`       |
// | `style.property`     | Ubah gaya CSS              | `elemen.style.backgroundColor = "yellow"` |
// | `classList.add()`    | Tambah class CSS           | `elemen.classList.add("aktif")`           |
// | `classList.remove()` | Hapus class CSS            | `elemen.classList.remove("aktif")`        |
// | `classList.toggle()` | Tambah/hapus otomatis      | `elemen.classList.toggle("aktif")`        |
// | `value`              | Ambil/ubah nilai input     | `input.value = "Isi baru"`                |
// | `src` / `href`       | Ganti sumber gambar/tautan | `img.src = "foto.jpg"`                    |


// | Konsep               | Contoh                           | Penjelasan                              |
// | -------------------- | -------------------------------- | --------------------------------------- |
// | `createElement()`    | `document.createElement("li")`   | Membuat elemen baru                     |
// | `appendChild()`      | `parent.appendChild(child)`      | Menambahkan elemen ke dalam elemen lain |
// | `textContent`        | `li.textContent = "Tugas baru"`  | Mengisi teks                            |
// | `classList.toggle()` | `li.classList.toggle("selesai")` | Menambah / hapus class CSS              |
// | `removeChild()`      | `ul.removeChild(li)`             | Menghapus elemen dari DOM               |


// | Property             | Kegunaan                   | Contoh                                    |
// | -------------------- | -------------------------- | ----------------------------------------- |
// | `innerHTML`          | Mengambil/ubah isi HTML    | `elemen.innerHTML = "<b>Teks</b>"`        |
// | `textContent`        | Hanya teks (tanpa tag)     | `elemen.textContent = "Teks biasa"`       |
// | `style.property`     | Ubah gaya CSS              | `elemen.style.backgroundColor = "yellow"` |
// | `classList.add()`    | Tambah class CSS           | `elemen.classList.add("aktif")`           |
// | `classList.remove()` | Hapus class CSS            | `elemen.classList.remove("aktif")`        |
// | `classList.toggle()` | Tambah/hapus otomatis      | `elemen.classList.toggle("aktif")`        |
// | `value`              | Ambil/ubah nilai input     | `input.value = "Isi baru"`                |
// | `src` / `href`       | Ganti sumber gambar/tautan | `img.src = "foto.jpg"`                    |



///////////////////////////////////////////////////////////////////////////////////////////////

// BELAJAR EVENT LISTENERS


// element.addEventListener("click", function)

// const buttonTwo = document.querySelector('.btn-1');

// function alertBtn() {
//     alert("pantekss");
// };


// buttonTwo.addEventListener("click", alertBtn);


// Mouse over

// const newBackground = document.querySelector('.btn-2');

// function change() {
//     newBackground.style.backgroundColor = "Blue";
// }

// newBackground.addEventListener("mouseover", change);

// Reveal Event

// const revealBtn = document.querySelector('.reveral-btn ');
// const hidden = document.querySelector('.hidden-content');

// function revealContent() {
//     if (hidden.classList.contains('reveral-btn')) {
//         hidden.classList.remove('reveral-btn')
//     } else {
//         hidden.classList.add('reveral-btn')
//     }
// }

// revealBtn.addEventListener("click", revealContent);


/////// Event Propagretion


       // Event target

    //    document.getElementById('container').addEventListener('click', function(e) {
    //         console.log("Event target:", e.target);
    //         });

        
        // Event Bubbling
            //  document.getElementById('parent').addEventListener('click', function() {
            // console.log('Parent diklik');
            // });

            // document.getElementById('child').addEventListener('click', function() {
            // console.log('Child diklik');
            // });

        // Event bublling
        // document.getElementById('parent').addEventListener('click', function() {
        //     console.log('Parent (capturing)');}, true);

        //     document.getElementById('child').addEventListener('click', function() {
        //     console.log('Child (target)');
        //     });





      // Gabungan
// function logEvent(phase, elem) {
//   console.log(`${phase} pada ${elem}`);
// }

// // Capturing phase
// document.getElementById('grandparent').addEventListener('click', () => logEvent('Capturing', 'Grandparent'), true);
// document.getElementById('parent').addEventListener('click', () => logEvent('Capturing', 'Parent'), true);

// // Target & Bubbling phase
// document.getElementById('parent').addEventListener('click', () => logEvent('Bubbling', 'Parent'));
// document.getElementById('grandparent').addEventListener('click', () => logEvent('Bubbling', 'Grandparent'));

// document.getElementById('child').addEventListener('click', () => logEvent('Target', 'Child'));


// | Konsep        | Arah Pergerakan Event               | Aktif Secara Default | Diatur dengan                            |
// | ------------- | ----------------------------------- | -------------------- | ---------------------------------------- |
// | **Capturing** | Dari atas ke bawah (parent → child) | ❌ Tidak              | `addEventListener(..., true)`            |
// | **Target**    | Tepat di elemen yang diklik         | ✅                    | —                                        |
// | **Bubbling**  | Dari bawah ke atas (child → parent) | ✅                    | `addEventListener(..., false)` (default) |
