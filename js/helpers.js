import { customers, products, orders } from "./data.js";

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

function printNameExcept(list, category){
    for(let i = 0; i < list.length; i++){
        if(list[i].category === category){
            continue;
        }
        console.log(list[i].name)
    }
}
printNameExcept(products, "furniture")

function sumQuantity(order){
    let sumOfQty = 0;
    for(let i = 0; i < order.items.length; i++){
        sumOfQty += order.items[i].qty;
    }
    return sumOfQty;
}
console.log(sumQuantity(orders[2]));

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

function countDownStock(n){
    while(n >= 1){
        console.log(n);
        n = n - 1
    }
    return "sold out!"
}
console.log(countDownStock(products[0]?.stock));

function askUntilValid(){
    let num;
    do{
        const input = prompt("Enter the number between 1 and 10: ")
        num = Number(input)
    }while(num < 1 || num > 10 || Number.isNaN(num))
    return num;
}
console.log(askUntilValid());

function multiplicationTable(n){
    for(let i = 1; i <= n; i++){
        let row = "";
        for(let j = 1; j <= n; j++){
            row += (i * j) + "\t"
        }
        console.log(row);
    }
}
multiplicationTable(4);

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


function formatDate(dateString){
    const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const [year, month, date] = dateString.split('-');
    const monthName = monthsShort[Number.parseInt(month, 10) - 1];
    return `${date} ${monthName} ${year}`
}
console.log(formatDate("2026-9-02"))

function slugify(text){
    return text.trim().split(" ").join("-")
}
console.log(slugify("21 July 2029"));

function sumAll(){
    let sum = 0;
    for(let i = 0; i < arguments.length; i++){
        sum = sum + arguments[i];
    }
    //console.log(arguments)
    return sum;
}
console.log(sumAll(12, 45, 67, 89, 12));