document.getElementById("formMekanik").addEventListener("submit", function(e) {
  e.preventDefault();
  const nama = document.getElementById("namaMekanik").value;
  const spesialis = document.getElementById("spesialis").value;

  const row = `<tr><td>${nama}</td><td>${spesialis}</td><td><button onclick="this.parentElement.parentElement.remove()">Hapus</button></td></tr>`;
  document.getElementById("tabelMekanik").innerHTML += row;
});