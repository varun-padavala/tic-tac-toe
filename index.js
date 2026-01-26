const boxes = document.querySelectorAll(".slot");
const msg = document.getElementById("turn");

let player = "X";
msg.textContent = "Turn: X";

function winCheck(p) {
  if (boxes[0].textContent===p && boxes[1].textContent===p && boxes[2].textContent===p) return [0,1,2];
  if (boxes[3].textContent===p && boxes[4].textContent===p && boxes[5].textContent===p) return [3,4,5];
  if (boxes[6].textContent===p && boxes[7].textContent===p && boxes[8].textContent===p) return [6,7,8];

  if (boxes[0].textContent===p && boxes[3].textContent===p && boxes[6].textContent===p) return [0,3,6];
  if (boxes[1].textContent===p && boxes[4].textContent===p && boxes[7].textContent===p) return [1,4,7];
  if (boxes[2].textContent===p && boxes[5].textContent===p && boxes[8].textContent===p) return [2,5,8];

  if (boxes[0].textContent===p && boxes[4].textContent===p && boxes[8].textContent===p) return [0,4,8];
  if (boxes[2].textContent===p && boxes[4].textContent===p && boxes[6].textContent===p) return [2,4,6];

  return null;
}


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.textContent !== "") return;

    box.textContent = player;
    box.disabled = true;

    const winLine = winCheck(player);


    if (winLine) {
      msg.textContent = player + " WON 🎉";

      winLine.forEach((i) => {
        boxes[i].classList.add("win");
      });

      boxes.forEach((b) => b.disabled = true);
      return;
    }


    let full = true;
    boxes.forEach((b) => {
      if (b.textContent === "") full = false;
    });

    if (full) {
      msg.textContent = "DRAW 😐";
      return;
    }

    player = player === "X" ? "O" : "X";
    msg.textContent = "Turn: " + player;
  });
});


function reset() {
  boxes.forEach((box) => {
    box.textContent = "";
    box.disabled = false;
    box.classList.remove("win");
  });

  player = "X";
  msg.textContent = "Turn: X";
}
