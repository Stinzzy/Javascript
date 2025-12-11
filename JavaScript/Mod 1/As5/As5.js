function checkLeapYear() {
  var yearText = document.getElementById("yearInput").value;
  var year = parseInt(yearText);

  if (isNaN(year)) {
    document.getElementById("result").Htmlweb = "Please type a number.";
    return;
  }

  var isLeap = false;

   if (year % 4 === 0) {
    if (year % 100 === 0) {
      if (year % 400 === 0) {
        isLeap = true;
      } else {
        isLeap = false;
      }
    } else {
      isLeap = true;
    }
  } else {
    isLeap = false;
  }

  if (isLeap) {
    document.getElementById("result").Htmlweb =
      year + " is a leap year.";
  } else {
    document.getElementById("result").Htmlweb =
      year + " isnt a leap year.";
  }
}