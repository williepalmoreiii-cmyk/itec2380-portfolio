// Keep this classroom demonstration on the page.
const donationForm = document.getElementById("donation-form");
const formMessage = document.getElementById("form-message");

// Enable the practice check only when this local script is available.
donationForm.querySelector('button[type="submit"]').disabled = false;

donationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    donationForm.reset();
    formMessage.textContent = "Your practice form passed validation. No information was sent or saved.";
});

donationForm.addEventListener("reset", function () {
    formMessage.textContent = "";
});
