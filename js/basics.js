/*
 * 1. VARIABLE DECLARATIONS AND DATA TYPES
 *
 * Declare variables and log their values and data types.
 */

const shopName = "Farm Link";
const openingYear = 2020;
const isOpen = true;
const manager = null;
let nextPromo;
const categoriesCount = 4;

console.log(shopName, typeof shopName);
console.log(openingYear, typeof openingYear);
console.log(isOpen, typeof isOpen);
console.log(manager, typeof manager);
console.log(nextPromo, typeof nextPromo);
console.log(categoriesCount, typeof categoriesCount);


/*
 * 2. NUMBER CONVERSION
 *
 * Convert a value to a number.
 * Return 0 only when the conversion produces NaN.
 */

function toNumber(value) {
    const result = Number(value);

    if (Number.isNaN(result)) {
        return 0;
    }

    return result;
}

console.log(toNumber("15000")); // 15000
console.log(toNumber("15,000")); // 0
console.log(toNumber("")); // 0
console.log(toNumber(null)); // 0
console.log(toNumber("abc")); // 0
console.log(toNumber(true)); // 1


/*
 * 3. CHECKING EMPTY VALUES
 *
 * Return true for:
 * "", null, undefined, 0, NaN and an empty array.
 */

function isEmpty(value) {
    return (
        value === "" ||
        value === null ||
        value === undefined ||
        value === 0 ||
        Number.isNaN(value) ||
        (Array.isArray(value) && value.length === 0)
    );
}

console.log(isEmpty("")); // true
console.log(isEmpty(null)); // true
console.log(isEmpty(undefined)); // true
console.log(isEmpty(0)); // true
console.log(isEmpty(NaN)); // true
console.log(isEmpty([])); // true

console.log(isEmpty("Hello")); // false
console.log(isEmpty(25)); // false
console.log(isEmpty([1, 2, 3])); // false
console.log(isEmpty(false)); // false
console.log(isEmpty({})); // false


/*
 * 4. COMPARISON AND ARITHMETIC OPERATORS
 *
 * Demonstrating unexpected JavaScript comparison results.
 */

function explainComparisons() {

    // Loose equality converts values before comparing.
    console.log(0 == ""); // true: "" is converted to 0.

    // Strict equality checks both value and data type.
    console.log(0 === ""); // false: Number and String are different types.

    // Loose equality considers null and undefined equal.
    console.log(null == undefined); // true

    // Strict equality does not consider them equal.
    console.log(null === undefined); // false

    // NaN is not equal to anything, including itself.
    console.log(NaN == NaN); // false

    // Multiplication converts numeric strings into numbers.
    console.log("5" * "2"); // 10

    // The + operator joins strings when one operand is a string.
    console.log("5" + 2); // "52"

    // typeof null returns "object" due to a historical JavaScript bug.
    console.log(typeof null); // "object"

    // Comparisons are evaluated from left to right.
    console.log(1 < 2 < 3); // true: true becomes 1, then 1 < 3.

    console.log(3 > 2 > 1); // false: true becomes 1, then 1 > 1.

    // Loose equality converts the string into a number.
    console.log(10 == "10"); // true

    // Boolean true is converted to 1.
    console.log(true == 1); // true

    // Boolean and Number are different types.
    console.log(false === 0); // false
}

explainComparisons();


/*
 * 5. HOISTING
 *
 * Demonstrate the difference between function declarations
 * and function expressions.
 */

// Function declaration
sayHello();

function sayHello() {
    console.log("Hello!");
}

// Function declarations are hoisted with their definitions.
// Therefore, they can be called before their position in the code.


// Function expression
const sayGoodbye = function () {
    console.log("Goodbye!");
};

sayGoodbye();

// Function expressions assigned to const are not initialized
// until execution reaches their declaration.
// Calling them before initialization causes a ReferenceError.
