function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}
function digitSum(num) {
    let sum = 0;
    while (num > 0) {
        sum += num % 10;
        num = Math.floor(num / 10);
    }
    return sum;
}
function containsZero(num) {
    return num.toString().includes("0");
}
let L = parseInt(prompt("Enter L"));
let R = parseInt(prompt("Enter R"));
let K = parseInt(prompt("Enter K"));
let count = 0;
for (let x = L; x <= R; x++) {
    if (x % K === 0 && !containsZero(x)) {
        let s = digitSum(x);
        if (isPrime(s)) count++;
    }
}
alert(count);