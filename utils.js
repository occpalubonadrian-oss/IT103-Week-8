/*
 * IT103 - Programming 1
 * WEEK 8 - Functions II
 * Laboratory 8 - Convert and Justify
 * Name: Kent Adrian Palubon
 */

/*
 * IT103 - Programming 1
 * WEEK 8 - Functions II
 * Laboratory 8 - Convert and Justify
 * Name: Kent Adrian Palubon
 */

// 1. Arrow Function
// Calculates the average of three numbers.

const computeAverage = (a, b, c) => {
    if (
        typeof a !== "number" ||
        typeof b !== "number" ||
        typeof c !== "number"
    ) {
        return "Numbers only";
    }

    return Number(((a + b + c) / 3).toFixed(2));
};

// 2. Arrow Function
// Formats the name into LAST NAME, First Name.

const formatName = (first, last) =>
    `${last.toUpperCase()}, ${first}`;

// 3. Named Function Declaration
// Counts the passing scores in an array.

function countPassing(scores, passingMark = 75) {
    let count = 0;

    for (const score of scores) {
        if (score >= passingMark) {
            count++;
        }
    }

    return count;
}

// TEST CASES

console.log(computeAverage(88, 92, 79));
console.log(formatName("Kent Adrian", "Palubon"));
console.log(countPassing([88, 62, 95, 74, 81]));

// ADDITIONAL TEST CASES

console.log(computeAverage(100, 100, 100));
console.log(computeAverage("hello", 90, 80));
console.log(countPassing([80, 85, 90], 85));
