const percentage = Number(prompt("Enter your percentage"));

if (percentage <= 100 && percentage >= 90) {
  alert("Your grade is : A+");
} else if (percentage <= 89 && percentage >= 80) {
  alert("Your grade is : A");
} else if (percentage <= 79 && percentage >= 70) {
  alert("Your grade is : B");
} else if (percentage <= 69 && percentage >= 60) {
  alert("Your grade is : C");
} else if (percentage <= 59 && percentage >= 50) {
  alert("Your grade is : D");
} else {
  alert("Your are fail");
}
