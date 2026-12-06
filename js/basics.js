// Declare these variables at the top of the file and log each one with its typeof:
//shopName (string), openingYear (number), isOpen (boolean), manager (null), nextPromo
// (declared but not assigned), categoriesCount (number of unique categories, count it
// by hand for now).

const shopName = "Coffee Nikii";
const openingYear = 2026;
const isOpen = true;
const manager = null;
let nextPromo;
const categoriesCount = 3;

console.log(shopName, typeof shopName);
console.log(openingYear, typeof openingYear);
console.log(manager, typeof manager);
console.log(nextPromo, typeof nextPromo);
console.log(categoriesCount, typeof categoriesCount);

/** Write a function toNumber(value) that converts a value to a number
 * and returns 0 if the result is NaN. Test with "15000", "15,000", "", null,
 *  "abc", true. */

function toNumber(value) {
  const result = Number(value);

  if (Number.isNaN(result)) {
    return 0;
  }

  return result;
}
console.log(toNumber("15000"));
console.log(toNumber("15,000"));
console.log(toNumber(""));
console.log(toNumber(null));
console.log(toNumber("abc"));
console.log(toNumber(true));

/** Write a function isEmpty(value) that returns true for "", null,
 *  undefined, 0, NaN and an empty array, and false for everything else.
 * (Hint: how do you check an array is empty?) */

function isEmpty(value) {
  return (
    value === "" ||
    value === null ||
    value === undefined ||
    value === 0 ||
    value === NaN ||
    Number.isNaN(value) ||
    (Array.isArray(value) && value.length === 0)
  );
}

console.log(isEmpty(""));
console.log(isEmpty(null));
console.log(isEmpty(undefined));
console.log(isEmpty(0));
console.log(isEmpty(NaN));
console.log(isEmpty([]));

console.log(isEmpty("Hello"));
console.log(isEmpty(25));
console.log(isEmpty([1, 2, 3]));
console.log(isEmpty(false));
console.log(isEmpty({}));

//Write explainComparisons() that logs at least 10 comparisons with a comment explaining each result
// Start with these and add your own:

function explainComparisons() {
  console.log(0 == "");
  // true: == converts the empty string to 0 before comparing.

  console.log(0 === "");
  // false: === checks both value and data type. Number is not a String.

  console.log(null == undefined);
  // true: null and undefined are equal when using ==.

  console.log(null === undefined);
  //false: null and undefined are equal when using ===.They have different data type

  console.log("5" * "2");
  // 10: Multiplication converts both strings into numbers.

  console.log("5" + 2);
  // "52": + joins strings when one operand is a string.

  console.log(typeof null);
  // "object": This is a historical JavaScript behavior.

  console.log(NaN == NaN);
  // false: NaN is not equal to itself.

  console.log(1 < 2 < 3);
  // true: 1 < 2 is true, then true becomes 1, so 1 < 3.

  console.log(3 > 2 > 1);
  // false: 3 > 2 is true, then true becomes 1, so 1 > 1 is false.

  console.log(10 == "10");
  // true: == converts the string "10" into a number.

  console.log(true == 1);
  // true: true is converted into 1.

  console.log(false === 0);
  // false: Boolean and Number are different data types.
}
explainComparisons();

//Hoisting demo: write a small function that shows the difference between calling a function
//  declaration before it is defined and calling a function expression before it is defined.
//  Comment what happens in each case.

// function declaration
sayHello();

function sayHello() {
  console.log("Hello!");
} 
// JavaScript hoists function declarations meaning you can call them before
//  their position in the code.

//function expression

sayGoodbye();
 const sayGoodbye = function(){
    console.log("Goodbye!");
 }
 //This does not work because const variables cannot be accessed before initialization.
