
function searchEquipment() {

    let equipment = document.getElementById("equipmentSearch").value;
    let date = document.getElementById("eventDate").value;
    let location = document.getElementById("eventLocation").value;

    if (equipment === "" || date === "" || location === "") {

        alert("Please complete all fields.");

    } else {

        window.location.href = "equipment.html";

    }
}


// FILTER EQUIPMENT BY CATEGORY
function filterProducts(category, button) {

    let products = document.querySelectorAll(".product-card");
    let categories = document.querySelectorAll(".category");

    // Remove active class
    categories.forEach(function(item) {
        item.classList.remove("active");
    });

    // Add active class
    button.classList.add("active");

    // Display selected products
    products.forEach(function(product) {

        if (category === "all" ||
            product.dataset.category === category) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}
