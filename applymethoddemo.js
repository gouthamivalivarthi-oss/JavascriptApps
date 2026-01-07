// apply method
const productinfo = {
    productdetails: function (price, stock) {
        return this.productname + " costs $" + price + " and has " + stock + " items in stock.";
    }
};
const product = {
    productname: "Laptop"
};
console.log(productinfo.productdetails.apply(product, [1200, 30]));
