import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import { loadProducts , loadProductsFetch } from '../data/products.js';
import { loadCart } from '../data/cart-class.js';
// import "../data/backend-practice.js ";

// import "../data/cart-class.js";

/*loadProducts(() =>{
 renderOrderSummary();
 renderPaymentSummary();
})*/



 /*new Promise((resolve) => {
    loadProducts(() =>{
        resolve()
    })

}).then((resolve) =>{
    return new Promise((resolve) => {
        loadCart(() =>{
         resolve()
        })
    })

}).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
}).catch(() =>{
    console.log("finished");
    
})*/



//features of Promises
//1 ---------> feature we can give the parameter in the first resolve and it will the parameter after then()--------------------------

/*new Promise((resolve) =>{
    loadProducts(() =>{
     resolve("value1")
    })
}).then((value) => {
    console.log(value);
    return new Promise((resolve) =>{
        loadCart(() =>{
            resolve()
        })
     })

}).then(() =>{
   renderOrderSummary();
   renderPaymentSummary();
})*/


//second feature --> we can run multiple promises at the same time----------

/*Promise.all([
    loadProductsFetch(),
    new Promise((resolve) =>{
        loadCart(() =>{
            resolve()
        })
    })
]).then((values) =>{
    console.log(values);
    renderOrderSummary();
    renderPaymentSummary();
})*/



//async and await use instead of promises and callback

async function loadpage(){
await loadProductsFetch();

 const value = await new Promise((resolve) =>{
        loadCart(() =>{
            resolve("value3")
        })
    });
    renderOrderSummary();
    renderPaymentSummary();
}
loadpage()
