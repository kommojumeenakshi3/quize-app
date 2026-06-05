let quantity = 1;
let price = 50000;

function increaseQuantity() {
    quantity++;

    document.getElementById("qty").innerHTML = quantity;
    document.getElementById("items").innerHTML = quantity;
    document.getElementById("price").innerHTML = quantity * price;
}

function decreaseQuantity() {

    if(quantity > 1){

        quantity--;

        document.getElementById("qty").innerHTML = quantity;
        document.getElementById("items").innerHTML = quantity;
        document.getElementById("price").innerHTML = quantity * price;
    }
}