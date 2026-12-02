// Keep this classroom demonstration on the page.
const donationForm = document.getElementById("donation-form");
const formMessage = document.getElementById("form-message");

donationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    donationForm.reset();
    formMessage.textContent = "Your practice form passed validation. No information was sent or saved.";
});

donationForm.addEventListener("reset", function () {
    formMessage.textContent = "";
});
