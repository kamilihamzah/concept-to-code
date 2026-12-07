
document.addEventListener("DOMContentLoaded", () => {
    const PAYPAL_USERNAME = "https://paypal.me/talentedtechguy"; // Replace with your PayPal.me username

    const tabPaypal = document.getElementById("tab-paypal");
    const tabUpi = document.getElementById("tab-upi");
    const panelPaypal = document.getElementById("panel-paypal");
    const panelUpi = document.getElementById("panel-upi");

    // Tab switching
    tabPaypal.addEventListener("click", () => {
        tabPaypal.classList.add("active");
        tabUpi.classList.remove("active");
        panelPaypal.classList.remove("hidden");
        panelUpi.classList.add("hidden");
    });

    tabUpi.addEventListener("click", () => {
        tabUpi.classList.add("active");
        tabPaypal.classList.remove("active");
        panelUpi.classList.remove("hidden");
        panelPaypal.classList.add("hidden");
    });

    // PayPal USD logic
    const usdDisplay = document.getElementById("usd-display");
    const usdCustom = document.getElementById("usd-custom");
    const usdPills = document.querySelectorAll(".usd-pill");
    const paypalBtn = document.getElementById("paypal-pay-btn");

    function updateUsd(amount) {
        const val = Number(amount) || 0;
        usdDisplay.textContent = `$${val}`;
        if (val > 0) {
            paypalBtn.href = `https://paypal.me/${PAYPAL_USERNAME}/${val}USD`;
            paypalBtn.classList.remove("disabled");
            paypalBtn.classList.add("active-btn");
        } else {
            paypalBtn.href = "#";
            paypalBtn.classList.add("disabled");
            paypalBtn.classList.remove("active-btn");
        }
    }

    usdPills.forEach(pill => {
        pill.addEventListener("click", () => {
            usdPills.forEach(p => p.classList.remove("selected"));
            pill.classList.add("selected");
            usdCustom.value = pill.dataset.amount;
            updateUsd(pill.dataset.amount);
        });
    });

    usdCustom.addEventListener("input", () => {
        usdPills.forEach(p => p.classList.remove("selected"));
        updateUsd(usdCustom.value);
    });

    // UPI INR logic
    const inrDisplay = document.getElementById("inr-display");
    const inrCustom = document.getElementById("inr-custom");
    const inrPills = document.querySelectorAll(".inr-pill");
    const formInrAmount = document.getElementById("form-inr-amount");

    function updateInr(amount) {
        const val = Number(amount) || 0;
        inrDisplay.textContent = `₹${val}`;
        formInrAmount.value = val;
    }

    inrPills.forEach(pill => {
        pill.addEventListener("click", () => {
            inrPills.forEach(p => p.classList.remove("selected"));
            pill.classList.add("selected");
            inrCustom.value = pill.dataset.amount;
            updateInr(pill.dataset.amount);
        });
    });

    inrCustom.addEventListener("input", () => {
        inrPills.forEach(p => p.classList.remove("selected"));
        updateInr(inrCustom.value);
    });

    // Copy UPI ID button
    const copyBtn = document.getElementById("copy-upi-btn");
    const upiIdText = document.getElementById("upi-id-text").textContent;

    copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(upiIdText).then(() => {
            copyBtn.textContent = "COPIED!";
            setTimeout(() => {
                copyBtn.textContent = "COPY ID";
            }, 2000);
        });
    });
});
