// // let age = 20;
// // if (age >= 18) {
// //     console.log("Adult"); // [cite: 2]
// // } else {
// //     console.log("Not an adult"); // [cite: 2]
// // }
// // function printTen() {
// //     for (let i = 1; i <= 10; i++) {
// //         console.log(i);
// //     }
// // }
// // This defines the logic [cite: 90]
// function sumNaturalNumbers(n) {
//     let sum = 0;
//     for (let i = 1; i <= n; i++) {
//         sum += i;
//     }
//     return sum;
// }

// // THIS IS THE FIX: You must call the function to see the result
// console.log("The sum is: " + sumNaturalNumbers(10));
// q1
function printTen() {
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
}

// ADD THIS LINE TO MAKE IT WORK:
 printTen();
//  q2
 function sumNaturalNumbers(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
// You must call it AND log it to see a result
console.log(sumNaturalNumbers(10)); 
// q3
function printEvens() {
    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}
// Call the function to start the loop
printEvens();
// 6. Multiplication table of 5
function tableOfFive() {
    for (let i = 1; i <= 10; i++) {
        console.log(`5 * ${i} = ${5 * i}`);
    }
}
tableOfFive();
// 7. Numbers from 10 to 1 (Reverse)
function printReverse() {
    for (let i = 10; i >= 1; i--) {
        console.log(i);
    }
}
printReverse()
// 2. Sum of first 'n' numbers: Adds numbers to a total variable.
function sumNumbers(n) {
    let total = 0;
    for (let i = 1; i <= n; i++) {
        total += i;
    }
    return total;
}

console.log(sumNumbers(10)); 
// 2. Sum of first 'n' numbers: Adds numbers to a total variable.
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(factorial(5)); // 
// 5. Factorial of 'n': Multiplies numbers from 1 to n
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(factorial(5)); // 
// 9 & 10. Sum of Evens/Odds (1-50)
function sumEvens() {
    let total = 0;
    for (let i = 1; i <= 50; i++) {
        if (i % 2 === 0) total += i;
    }
    return total;
}
console.log(sumEvens());
// 12. Fibonacci Sequence (First 10): Tracks the two previous numbers
function fibonacci() {
    let a = 0, b = 1;
    for (let i = 1; i <= 10; i++) {
        console.log(a);
        let temp = a + b;
        a = b;
        b = temp;
    }
}
fibonacci();
// 14. Square of numbers 1 to 10: Multiplies a number by itself.
function printSquares() {
    for (let i = 1; i <= 10; i++) {
        console.log(i * i);
    }
}
printSquares();
// 15. Sum of Squares: Adds i^2to the total.
function sumSquares(n) {
    let total = 0;
    for (let i = 1; i <= n; i++) {
        total += (i * i);
    }
    return total;
}
console.log(sumSquares(3)); // 1 + 4 + 9 = 14
// 7. Smallest > 0 divisible by 3 and 4: Returns the first match found
function findSmallest() {
    for (let i = 1; i <= 100; i++) {
        if (i % 3 === 0 && i % 4 === 0) return i;
    }
}
console.log(findSmallest()); // Output: 12
// 20. Multiples of 3 or 5 below 100: Uses the OR (||) operator.
function sumThreeFive() {
    let total = 0;
    for (let i = 1; i < 100; i++) {
        if (i % 3 === 0 || i % 5 === 0) total += i;
    }
    return total;
}
console.log(sumThreeFive());
// loop questions:
// 1. Counting from 1 to 20
function countToTwenty() {
    for (let i = 1; i <= 20; i++) {
        console.log(i);
    }
}
countToTwenty();
// 4. Print Numbers from 1 to 100
function countToOneHundred() {
    for (let i = 1; i <= 100; i++) {
        console.log(i);
    }
}
countToOneHundred();
// 6. Count Down from 20 to 1
function countDownTwenty() {
    for (let i = 20; i >= 1; i--) {
        console.log(i);
    }
}
countDownTwenty();
// 11. Print Numbers in Reverse (50 to 1)
function reverseFifty() {
    for (let i = 50; i >= 1; i--) {
        console.log(i);
    }
}
reverseFifty();
// 2. Sum of First 10 Numbers
function sumTen() {
    let sum = 0;
    for (let i = 1; i <= 10; i++) {
        sum += i;
    }
    console.log("Sum of first 10:", sum);
}
sumTen();
// 5. Sum of Odd Numbers (1 to 10)
function sumOddsTen() {
    let sum = 0;
    for (let i = 1; i <= 10; i++) {
        if (i % 2 !== 0) sum += i;
    }
    console.log("Sum of odds (1-10):", sum);
}
sumOddsTen();
// 9. Sum of First 100 Numbers
function sumHundred() {
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        sum += i;
    }
    console.log("Sum of first 100:", sum);
}
sumHundred();
// 3. Multiplication Table of 5
function tableOfFive() {
    for (let i = 1; i <= 10; i++) {
        console.log(`5 * ${i} = ${5 * i}`);
    }
}
tableOfFive();
// 7. Print First 10 Multiples of 3
function multiplesOfThree() {
    for (let i = 1; i <= 10; i++) {
        console.log(i * 3);
    }
}
multiplesOfThree();
// 17. Print First 10 Multiples of 4
function multiplesOfFour() {
    for (let i = 1; i <= 10; i++) {
        console.log(i * 4);
    }
}
multiplesOfFour();
// Squares of Numbers (1 to 10)
function printSquares() {
    for (let i = 1; i <= 10; i++) {
        console.log(i * i);
    }
}
printSquares();
// 10. Cube of Numbers (1 to 5)
function printCubes() {
    for (let i = 1; i <= 5; i++) {
        console.log(i * i * i);
    }
}
printCubes();
