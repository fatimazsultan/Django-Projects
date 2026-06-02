var cafename="Book cafe";
let totalOrders =0;
const cafe={
    name: "Book Cafe",
    location:"Topi",
    open:true,
    showInfo: function(){
        console.log("Welcom to "+this.name);
    }
}

const drinks=["Espresso", "Latte", "Cappuccino"];
cafe.showInfo();
const orderButton = document.getElementById("orderBtn");
orderButton.addEventListener("click", function(){
    alert("Scroll down to place your order!");
    console.log("Order button was clicked!");
});

const form = document.getElementById("orderForm");
form.addEventListener("submit", function(event){
    event.preventDefault();
    let name = document.getElementById("name").value;
    //let drink = document.getElementById("drink").value;
    let delivery = document.querySelector('input[name="delivery"]:checked');
    if(name === ""){
        alert("Please enter your name");
        return;
    }
    if(!delivery){
        alert("Please select delivery option");
        return;
    }

    totalOrders++;
    console.log("Customer:", name);
    console.log("Delivery:", delivery.value);
    console.log("Total Orders:", totalOrders);

    alert("Order placed successfullt!");

});




