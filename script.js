var monthlyButton = document.getElementById("monthly");
var yearlyButton = document.getElementById("yearly");

var prices = document.querySelectorAll(".price");
var units = document.querySelectorAll(".unit");

function setPeriod(period) {

    prices.forEach(function(price) {
        price.textContent = price.dataset[period];
    });

    units.forEach(function(unit) {
        unit.textContent = period === "monthly"
            ? "per month"
            : "per year";
    });

    monthlyButton.classList.toggle(
        "active", period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active", period === "yearly"
    );

    monthlyButton.setAttribute(
        "aria-pressed", String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed", String(period === "yearly")
    );
}

monthlyButton.addEventListener("click", function() {
    setPeriod("monthly");
});

yearlyButton.addEventListener("click", function() {
    setPeriod("yearly");
});

// Default billing period
setPeriod("monthly");