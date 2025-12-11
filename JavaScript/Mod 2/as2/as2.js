function participants() {
  var countText = prompt("How many participants?");
  var count = parseInt(countText, 10);
  var names = [];
  var i;

  if (isNaN(count) || count <= 0) {
    return;
  }

  for (i = 0; i < count; i++) {
    var name = prompt("Enter name of participant " + (i + 1) + ":");
    names.push(name);
  }

  names.sort();

  var list = document.getElementById("participantList");
  list.innerHTML = "";

  for (i = 0; i < names.length; i++) {
    var item = document.createElement("li");
    item.textContent = names[i];
    list.appendChild(item);
  }
}
