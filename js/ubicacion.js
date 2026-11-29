
function closeDeliveryModal() {
    document.getElementById("deliveryModal").style.display = "none";
}


function selectDelivery(method) {
    const options = document.querySelector(".delivery-options");
    const deliveryBtn = document.getElementById("deliveryBtn");
    const pickupBtn = document.getElementById("pickupBtn");

    if (method === "delivery") {
        options.classList.remove("pickup");
        deliveryBtn.classList.add("active");
        pickupBtn.classList.remove("active");
    } else {
        options.classList.add("pickup");
        pickupBtn.classList.add("active");
        deliveryBtn.classList.remove("active");
    }
}

