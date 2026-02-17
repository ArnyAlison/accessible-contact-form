const form = document.getElementById("contact-form");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const message = document.getElementById("message");
const consent = document.getElementById("consent");
const queryType = document.querySelectorAll("input[name='queryType']");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    console.log("Form submitted");

    let isValid = true;

    if (firstName.value.trim() === "") {
        isValid = false;
        firstName.nextElementSibling.textContent = "First name is required";
        firstName.classList.add("input-error");
    } else {
        firstName.nextElementSibling.textContent = "";
        firstName.classList.remove("input-error");
    }

    if (lastName.value.trim() === "") {
        isValid = false;
        lastName.nextElementSibling.textContent = "Last name is required";
        lastName.classList.add("input-error");
    } else {
        lastName.nextElementSibling.textContent = "";
        lastName.classList.remove("input-error");
    }

    const emailValue = email.value.trim()
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value === "") {
        isValid = false;
        email.nextElementSibling.textContent = "Email is required";
        email.classList.add("input-error");
    } else if (!emailPattern.test(emailValue)) {
        isValid = false;
        email.nextElementSibling.textContent = "please enter a valid email address";
    } else {
        email.nextElementSibling.textContent = ""
        email.classList.remove("input-error");
    }

    if (message.value.trim() === "") {
        isValid = false;
        message.nextElementSibling.textContent = "Message is required";
        message.classList.add("input-error");
    } else {
        message.nextElementSibling.textContent = "";
        message.classList.remove("input-error");
    }

    const consentWrapper = consent.closest(".form-control");

    if (!consent.checked) {
        isValid = false;
        consentWrapper.querySelector(".error-message").textContent
        = "To submit this form, please consent.";
        consentWrapper.classList.add("input-error");

        consent.closest(".form-control").querySelector(".error-message").textContent =
        "To submit this form, please consent.";
    } else {
        consentWrapper.querySelector(".error-message").textContent =
        "";
        consentWrapper.classList.remove("input-error");
    }

    let radioSelected = false;

    queryType.forEach(radio => {
        if (radio.checked) {
            radioSelected = true;
        }
    });

    const radioError = 
    document.querySelector(".radio-options").nextElementSibling;
    const fieldset = document.querySelector("fieldset");

    if (!radioSelected) {
        isValid = false;
        radioError.textContent = "Please select a query type";
        fieldset.classList.add("input-error");
    } else {
        radioError.textContent = "";
        fieldset.classList.remove("input-error");
    }

    const successMessage = document.querySelector(".success-message");
    
    if (isValid) {
        successMessage.classList.remove("hidden");
        form.reset(); // clear inputs
    } else {
        successMessage.classList.add("hidden");
    }
});