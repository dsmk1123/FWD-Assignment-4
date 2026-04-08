let a = parseInt(prompt("Enter correct answers"));
let b = parseInt(prompt("Enter partially correct"));
let c = parseInt(prompt("Enter wrong answers"));
let score = 3 * a + b - 2 * c;
if (score < 0) {
    score = 0;
}
if (a + b + c > 50) {
    score -= 10;
}
let status;
if (score >= 60) {
    status = "PASS";
} else {
    status = "FAIL";
}
alert(score + ", " + status);