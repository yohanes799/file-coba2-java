const history = [];

function getComputerChoice() {
  const choices = ['batu', 'gunting', 'kertas'];
  return choices[Math.floor(Math.random() * 3)];
}

function getResult(player, computer) {
  if (player === computer) return 'Seri';
  if (
    (player === 'batu' && computer === 'gunting') ||
    (player === 'gunting' && computer === 'kertas') ||
    (player === 'kertas' && computer === 'batu')
  ) return 'Menang';
  return 'Kalah';
}

function playGame() {
  const player = document.getElementById('playerChoice').value;
  const computer = getComputerChoice();
  const result = getResult(player, computer);

  // CREATE
  history.push({ player, computer, result });
  renderHistory();
}

function renderHistory() {
  const list = document.getElementById('historyList');
  list.innerHTML = '';

  // READ
  history.forEach((game, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      Kamu: ${game.player}, Komputer: ${game.computer}, Hasil: ${game.result}
      <button onclick="updateGame(${index})">Ubah</button>
      <button onclick="deleteGame(${index})">Hapus</button>
    `;
    list.appendChild(li);
  });
}

function updateGame(index) {
  const newPlayer = prompt('Ubah pilihan kamu (batu/gunting/kertas):', history[index].player);
  if (newPlayer === 'batu' || newPlayer === 'gunting' || newPlayer === 'kertas') {
    const newComputer = getComputerChoice();
    const newResult = getResult(newPlayer, newComputer);
    history[index] = { player: newPlayer, computer: newComputer, result: newResult }; // UPDATE
    renderHistory();
  } else {
    alert('Pilihan tidak valid!');
  }
}

function deleteGame(index) {
  history.splice(index, 1); // DELETE
  renderHistory();
}
