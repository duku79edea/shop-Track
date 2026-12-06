/*Declare these variables at the top of the file and log each one with its typeof:
shopName (string), openingYear (number), isOpen (boolean), manager (null), nextPromo (declared but not assigned),
categoriesCount (number of unique categories, count it by hand for now). */
const shopName = "Farm Link";
const openingYear = 2020;
const isOpen = true;
const manager = null;
let nextPromo;
const categoriesCount = 4

console.log(typeof shopName);
console.log(typeof openingYear);
console.log(typeof isOpen);
console.log(typeof manager);
console.log(typeof nextPromo);
console.log(typeof categoriesCount);

// converting to numbers a values
function toNumber(value) {
    const num = Number(value);
    //console.log(typeof num);
    //console.log(num)
    return num ? num : 0;
}
//"15000", "15,000", "", null, "abc", true.
console.log(toNumber("15000"))
console.log(toNumber("15,000"))
console.log(toNumber(""))
console.log(toNumber(null))
console.log(toNumber("abc"))
console.log(toNumber("true"))


// "", null, undefined, 0, NaN and an empty array
function isEmpty(value) {
    return value === null ||
        value === undefined ||
        Number.isNaN(value) ||
        value === "" ||
        value === 0 ||
        Array.isArray(value) && value.length === 0;
}
console.log(isEmpty(null));
console.log(isEmpty(undefined));
console.log(isEmpty(NaN));
console.log(isEmpty(0));
console.log(isEmpty(""));
console.log(isEmpty([]));

//explain comparisons
function explainComparisons() {
    // 1. The comparisons operators (==) and (===)
    //The below comparison will be true because the empty string is automatically coerced to zero
    console.log(0 == ""); // true
    //The below comparison will be false because the strict equality checks for both value and the data type, so number is not equal to a string
    console.log(0 === ""); // false
    //The below comparison will be true, because JavaScript treats the two to be loosely equal to each other
    console.log(null == undefined); // true
    // The below comparison will be false, because null and undefined are two different primitive datatypes. So null is not equals to undefined
    console.log(null === undefined); // false
    // The below comparison will be false, because NaN by the standards of the IEEE 754 is not equaling to anything even itself
    console.log(NaN == NaN); // false

    // 2. Arithmetic operators (+, *, -)
    // The below operation will result to 10, because the * operator works on numbers only JavaScript coerces the strings to numbers and perform the operation
    console.log("5" * "2"); // 10
    // The below operation will result to 52, since the + operator is used for joining strings so JavaScript coerces the values to strings and adds them together
    console.log("5" + 2); // 52
    // The below operation will result to an object, this has being a bug from the first version of JavaScript
    console.log(typeof null); // object

    // 3. Chained relational operators
    // The below relational comparison will be true, because the comparison begins from the left to the right
    // ( 1 > 2 )> 3 => (true) > 3 => ( true is coerced to 1 ) > 3: true
    console.log(1 < 2 < 3); // true
    // The below will be false
    // ( 3 > 2 ) > 1 => ( true ) > 1 => ( true is coerced to 1) > 1: false
    console.log(3 > 2 > 1);
}
explainComparisons();

// Hoisting demo
// 1. Function declaration
fun1();
/* fun1 is hoisted with its full definition because it is a function declaration.
   We can call it before defining it, so the console logs: "I am super glad 1" */
function fun1() {
    console.log("I am super glad 1");
}

// 2. Function expression
/* fun2 is a function expression assigned to a const variable (which stays in the
   Temporal Dead Zone until initialized). Calling it early throws a ReferenceError:
   "Cannot access 'fun2' before initialization"
    when declared with var the function is hoisted and initialized with undefined,
    so the error that will be thrown is "fun2 is not a function"*/
fun2();
const fun2 = function() {
    console.log("I am super glad 2");
};
