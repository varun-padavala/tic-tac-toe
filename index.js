const slots = document.querySelectorAll(".slot");
const turnText = document.getElementById("turn");
let turn = "X";
const wins = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];
turnText.textContent = "Turn: X";
function checkWin(player) {
    for (let combo of wins) {
        if (combo.every(i => slots[i].textContent === player)) {
            return combo;
        }
    }
    return null;
}

slots.forEach(slot => {
    slot.addEventListener("click", () => {
        if (slot.textContent !== "") return;
        slot.textContent = turn;
        slot.disabled = true;
        const winningCombo = checkWin(turn);

if (winningCombo) {
    turnText.textContent = `${turn} WON 🎉`;

    winningCombo.forEach(i => {
        slots[i].classList.add("win");
    });

    slots.forEach(s => s.disabled = true);
    return;
}

        turn = turn === "X" ? "O" : "X";
        turnText.textContent = `Turn: ${turn}`;
    });
});
function reset() {
    slots.forEach(slot => {
        slot.textContent = "";
        slot.disabled = false;
        slot.classList.remove("win");
    });

    turn = "X";
    turnText.textContent = "Turn: X";
}
