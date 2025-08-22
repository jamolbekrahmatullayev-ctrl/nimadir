 function addPlayer() {
  let playerName = document.getElementById("playerName").value;
  if (playerName.trim() === "") {
    alert("O'yinchi ismini kiriting!");
    return;
  }

  let li = document.createElement("li");
  li.textContent = playerName;
  document.getElementById("players-list").appendChild(li);

  document.getElementById("playerName").value = "";
}
