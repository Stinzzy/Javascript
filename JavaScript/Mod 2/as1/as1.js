function askNumbers() {
  var numbers = [];
  var i;

  for (i = 0; i < 5; i++) {
    var input = prompt("Enter a number:");
    numbers.push(Number(input));
  }

  for (i = numbers.length - 1; i >= 0; i--) {
    console.log(numbers[i]);
  }
}