function sortStudent() {
  var name = document.getElementById("nameInput").value;

  if (name === "") {
    document.getElementById("result").innerHTML = "Please type a name.";
    return;
  }

  var draw = Math.floor(Math.random() * 4) + 1;
  var house = "";

  switch (draw) {
    case 1:
      house = "Gryffindor";
      break;
    case 2:
      house = "Slytherin";
      break;
    case 3:
      house = "Hufflepuff";
      break;
    case 4:
      house = "Ravenclaw";
      break;
  }

  document.getElementById("result").innerHTML =
    name + ", you are " + house + ".";
}
