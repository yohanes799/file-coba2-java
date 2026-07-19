
let result;
const history = [];
let computerChoice;


// console.log(computerChoice);

function rok(){
    computerChoice = Math.floor(Math.random() * 10);

    if(computerChoice  > 0 && computerChoice <=4 ) {
        result = "rock";
        alert(`you tie, computer choose ${result}`)
        console.log("rock");
        saveToHistory("rock", "tie", result);
    } else if(computerChoice > 4 && computerChoice >= 7){
        result = "paper";
        alert(`you lose, computer choose ${result}`)
        console.log("paper");
        saveToHistory("roc", "lose", result);

    } else {
        result = "scissors";
        alert(`you win, computer choose ${result}`)
        console.log("scissior");
        saveToHistory("rock", "win", result);
    }

    console.log(computerChoice);
    
}

function scr(){
    computerChoice = Math.floor(Math.random() * 10);

    if(computerChoice  > 0 && computerChoice <=4 ) {
        result = "rock";
        alert(`you lose, computer choose ${result}`)
        console.log("rock");
        saveToHistory("scissors", "lose", result);
    } else if(computerChoice > 4 && computerChoice >= 7){
        result = "paper";
        alert(`you win, computer choose ${result}`)
        console.log("paper");
        saveToHistory("scissors", "win", result);
    } else {
        result = "scissors";
        alert(`you tie, computer choose ${result}`)
        console.log("scissior");
        saveToHistory("scissors", "tie", result);
    }

    console.log(computerChoice);

}

function pap(){
    computerChoice = Math.floor(Math.random() * 10);

        computerChoice = Math.floor(Math.random() * 10);

    if(computerChoice  > 0 && computerChoice <=4 ) {
        result = "rock";
        alert(`you win, computer choose ${result}`)
        console.log("rock");
        saveToHistory("paper", "win", result);
    } else if(computerChoice > 4 && computerChoice >= 7){
        result = "paper";
        alert(`you tie, computer choose ${result}`)
        console.log("paper");
        saveToHistory("paper", "tie", result);
    } else {
        result = "scissors";
        alert(`you lose, computer choose ${result}`)
        console.log("scissior");
        saveToHistory("paper", "lose", result);
    }

    console.log(computerChoice);
}

// Tambahkan ke setiap fungsi untuk menyimpan hasil ke history
function saveToHistory(playerChoice, result, computerResult) {
  const entry = {
    id: Date.now(),
    player: playerChoice,
    computer: computerResult,
    result: result,
  };
  history.push(entry);
  renderHistory();
}

// Create + Read
function renderHistory() {
  const list = document.getElementById("list-history");
  list.innerHTML = "";

  history.forEach((item) => {
    const li = document.createElement("li");
    li.setAttribute("data-id", item.id);

    li.innerHTML = `
      Player: ${item.player}, Computer: ${item.computer}, Result: ${item.result}
      <button onclick="editHistory(${item.id})">Edit</button>
      <button onclick="deleteHistory(${item.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}

// Update
function editHistory(id) {
  const item = history.find((entry) => entry.id === id);
  if (item) {
    const newPlayer = prompt("Edit Player Move:", item.player);
    const newComputer = prompt("Edit Computer Move:", item.computer);
    const newResult = prompt("Edit Result:", item.result);
    if (newPlayer && newComputer && newResult) {
      item.player = newPlayer;
      item.computer = newComputer;
      item.result = newResult;
      renderHistory();
    }
  }
}

// Delete
function deleteHistory(id) {
  const index = history.findIndex((entry) => entry.id === id);
  if (index !== -1) {
    history.splice(index, 1);
    renderHistory();
  }
}










