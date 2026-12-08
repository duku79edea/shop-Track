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

//Returns the product or null. Use a loop or filter.
function findById(list, id){
    for(let i = 0; i < list.length; i++){
        if(list[i].id === id){
             return list[i];
        } 
       
    }
     return null;
}

console.log(findById(products, "P003"));

//another option 

function finder(list, id){
    const result =  list.filter(products => products.id === id);
    return result.length > 0 ? result : null;
}
console.log(finder(products, "P0022"));