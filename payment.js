const membership = document.getElementById("membership");

function updateOrderSummary() {

    const selectedOption =
        membership.options[membership.selectedIndex];

    const price = Number(selectedOption.value);

    const plan = selectedOption.text.trim().split(" - ")[0];

    const duration = selectedOption.dataset.duration;

    document.getElementById("totalPrice").textContent =
        "€" + price.toFixed(2);

    document.getElementById("finalPrice").textContent =
        "€" + price.toFixed(2);

    document.getElementById("planName").textContent =
        plan;

    document.getElementById("duration").textContent =
        duration;

}

membership.addEventListener("change", updateOrderSummary);

updateOrderSummary();

const paymentForm = document.getElementById("paymentForm");

paymentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("This is a demo payment. No real payment was processed.");
    const savedPlan = localStorage.getItem("selectedPlan");

if (savedPlan) {

    const planPrices = {
        "Basic": "25",
        "PRO": "40",
        "ELITE": "65"
    };

    membership.value = planPrices[savedPlan];

    updateOrderSummary();

}

});
