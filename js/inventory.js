import {products, customers,orders} from "./data.js"

//filter → products with stock > 0.
function getInStock(list){
    return list.filter(products => products.stock > 0);
}
console.log(getInStock(products));

//Products where 0 < stock <= threshold. If threshold is not given, use 5.
function getLowStock(list, threshold = 5){
    return list.filter(products => products.stock < 0 || products.stock <= threshold);
}
console.log(getLowStock(products, 6));

//Return the product or null. Use a loop or filter.
// Approach one: Using the for loop
function findById(list, id){
    for(let i = 0; i < list.length; i++){
        if(list[i].id === id){
             return list[i];
        }
    }
     return null;
}
// Approach two: Using the filter() method
function findById2(list, id){
    const result =  list.filter(products => products.id === id);
    return result.length > 0 ? result : null;
}
//Approach three: Using the find() method
function findById3(list, id){
    return list.find(item => item.id === id) || null;
}
console.log(findById(products, "P001"));
console.log(findById2(products, "P0022"));
console.log(findById3(products, "P003"));

// map -> array of names
function getNames(list){
    return list.map(person => person.name)
}
console.log(getNames(customers));

// reduce -> sum of price * stock
function totalInventoryValue(list){
    const totalArr = list.map(item => item.price * item.stock)
    return totalArr.reduce((cur, acc) => cur + acc, 0);
}
console.log(totalInventoryValue(products));

// forEach -> group by categories, {accessories: [.....], displays: [....]}
function groupByCategory(list){
    const grouped = {}
    list.forEach(item => {
        const key = item.category;
        if(!grouped[key]){
            grouped[key] = [];
        }
        grouped[key].push(item);
    })
    return grouped;
}
const results = groupByCategory(products);
console.log(results);

function allTags(list){
    const newArr = []
    for(let i = 0; i < list.length; i++){
        const productTag  = list[i].tags
        for(let j = 0; j < productTag.length; j++){
            const currentTag = productTag[j]
            if(newArr.indexOf(currentTag) === -1){
                newArr.push(currentTag)
            }
        }
    }
    return newArr.sort();
}
console.log(allTags(products));

function sortByPrice(list, direction) {
    const copy = list.slice()
    if(direction === "asc") {
       return copy.sort((a, b) => a.price - b.price)
    }
    return copy.sort((a, b) => b.price - a.price)
}
console.log(sortByPrice(products, "asc"));