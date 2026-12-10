import { customers, products, orders } from "./data.js";

// function to get the discount rate of the tier
function getDiscountRate(tier){
    switch(tier){
        case "gold":
            return 0.10;
        case "silver":
            return 0.05;
        case "bronze":
            return 0;
        default:
            return 0;
    }
}
console.log(getDiscountRate(customers[0]?.tier))

// function that labels the stock either out of stock, low stock, in stock and plenty.
function stockLabel(stock){
    if(stock === 0){
        return "Out of Stock"
    }else if(stock >= 1 && stock <= 5){
         return "Low Stock"
    }else if(stock >= 6 && stock <= 20){
        return "In Stock"
    }else{
        return "Plenty"
    }
}
console.log(stockLabel(products[6]?.stock))

//function that count the number of stock in the products list
function countInStock(list){
    let count = 0;
    for(let i = 0; i < list.length; i++){
        if(list[i].stock > 0){
            count++
        }
    }
    return count
}
console.log(countInStock(products))

// function to find first out-of-stock product in the products list
function findFirstOutOfStock(list){
    let stockName = null
    for (let i = 0; i < list.length; i++){
        if(list[i].stock === 0 || list[i].stock === null){
            stockName = list[i]
            break;
        }
    }
    return stockName
}
console.log(findFirstOutOfStock(products))

// function to print the names of stock except those with category being specified in the function
function printNameExcept(list, category){
    for(let i = 0; i < list.length; i++){
        if(list[i].category === category){
            continue;
        }
        console.log(list[i].name)
    }
}
printNameExcept(products, "furniture")

// function to sum the quantity of items of a specified product
function sumQuantity(order){
    let sumOfQty = 0;
    for(let i = 0; i < order.items.length; i++){
        sumOfQty += order.items[i].qty;
    }
    return sumOfQty;
}
console.log(sumQuantity(orders[2]));

// function to calculate the total of orders from of a specific product
function totalOrder(order, list){
    let total = 0;
    for(let i = 0; i < order.items.length; i++){
        const item = order.items[i];
        for(let j = 0; j < item.qty; j++){
            if(list[j].id === item.productId){
                total = total + list[j].price * item.qty
                break;
            }
        }
    }
    return total;
}
console.log(totalOrder(orders[0], products));

// function to count down the stock from the total up to sold out
function countDownStock(n){
    while(n >= 1){
        console.log(n);
        n = n - 1
    }
    return "sold out!"
}
console.log(countDownStock(products[0]?.stock));

// function that asks a user to input a number between 1 and 10, once the user places the right number return it or else ask the user again
function askUntilValid(){
    let num;
    do{
        const input = prompt("Enter the number between 1 and 10: ")
        num = Number(input)
    }while(num < 1 || num > 10 || Number.isNaN(num))
    return num;
}
console.log(askUntilValid());

// generating an N * N multiplication table
function multiplicationTable(n){
    const table = []
    for(let i = 1; i <= n; i++){
        let currentRow = [];
        for(let j = 1; j <= n; j++){
            currentRow.push(i * j);
        }
        table.push(currentRow);
    }
    return table
}
console.log(multiplicationTable(4))

// function that formats the price of a product to have the thousands separator
function formatPrice(amount){
    const str = String(amount);
    const separator = ","
    let result = '';
    let count = 0;

    for(let i = str.length - 1; i >= 0; i--){
        result = str[i] + result;
        count++
        console.log(result);
        if(count % 3 === 0 && i !== 0){
            result =  separator + result;
        }
    }
    return `RWF ${result}`;
}
console.log(formatPrice(products[2]?.stock))

// function that formats the date: for instance the date 2026-11-02 will become  02 Nov 2026
function formatDate(dateString){
    const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const [year, month, date] = dateString.split('-');
    const monthName = monthsShort[Number.parseInt(month, 10) - 1];
    return `${date} ${monthName} ${year}`
}
console.log(formatDate("2026-9-02"))

//function to separate the words using a dash
function slugify(text){
    return text.trim().split(" ").join("-")
}
console.log(slugify("21 July 2029"));

//function to sum all the arguments that will be passed in a function using the concept of the arguments object
function sumAll(){
    let sum = 0;
    for(let i = 0; i < arguments.length; i++){
        sum = sum + arguments[i];
    }
    //console.log(arguments)
    return sum;
}
console.log(sumAll(12, 45, 67, 89, 12));

// closures concept: a function that returns another function n number of times
function fn(i){
    console.log(i)
}
function repeat(fn, times){
    for(let i = 0; i < times; i++){
        fn(i)
    }
}
repeat(fn, 5)

// Implemented map method that imitates what the native map method of js do
function applyToEach(list, fn){
    const results = []
    for(let i = 0; i < list.length; i++){
        results.push(fn(list[i], i, list))
    }
    return results;
}
function func(elem){
    return elem * 3;
}
console.log(applyToEach([3, 5, 6, 7, 8], func))

// Id generator using the concepts of closures
function createIdGenerator(prefix){
    let count = 0;
    return function(){
        count++;
        const padded = String(count).padStart(3, "0");
        return `${prefix}${padded}`;
    }
    // Once we call the createIdGenerator, JavaScript creates memory for the count variable and returns function
    // Because the returned inner function forms a closure over this lexical environment,
    // JavaScript keeps 'count' alive in memory after createIdGenerator finishes executing,
    // allowing it to persist and update across calls while staying private from outside access.

}
const nextOrderId = createIdGenerator("0");
console.log(nextOrderId());
console.log(nextOrderId());
console.log(nextOrderId());
console.log(nextOrderId());

// making a counter using the concept of closures
function makeCounter(){
    let count = 9;
    return {
        increment: function increment() {
            count++;
            return count;
        },
        decrement: function decrement() {
            count--;
            return count;
        },
        getValue: function getValue() {
            return count;
        }
    }
}
const counter = makeCounter();
counter.increment();
counter.decrement();
counter.getValue();
console.log(counter.increment())
console.log(counter.increment())
console.log(counter.increment())
console.log(counter.decrement())
console.log(counter.getValue())

// a function returns a function once for the first time it is called, whereas in the second call it remembers the first call
function name(){
    return "My name is Derich"
}
function once(fn){
    let hasRun = false;
    let results;

    return function(){
        if(!hasRun){
            hasRun = true;
            results = fn()
        }
        return results
    }
}
const results = once(name)
console.log(results());
console.log(results());
console.log(results());

// Accidental forgetting of putting the var keyword when declaring a variable using the var
var message = "I am Global"; // Declared outside any function, so it lives in the global scope.

//FUNCTION DEMONSTRATING LOCAL SCOPE & ACCIDENTAL GLOBAL
function scopeDemo() {
    var message = "I am Local"; // Creates a brand-new local variable inside this function, hiding the global one.
    console.log("Inside function (local):", message); // Logs "I am Local" because JavaScript checks local scope first.

    // FORGETTING 'var'
    leakedVar = "I leaked to Global!"; // Without var/let/const, JS attaches this directly to the global object (e.g., window).
}
console.log("Before function (global):", message); // Logs "I am Global" (the original global variable).
scopeDemo(); // Executes the function, creating and logging the local 'message' and leaking 'leakedVar'.
console.log("After function (global):", message); // Still logs "I am Global" because the local 'var message' did not overwrite it.
console.log("Outside function (leaked):", leakedVar); // Logs "I leaked to Global!"—accessible outside even though it was created inside!