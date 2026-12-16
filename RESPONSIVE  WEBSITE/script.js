const inquiryForm = document.getElementById("inquiryForm");
const formMessage = document.getElementById("formMessage");

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + "Error");

    field.classList.add("input-error");
    field.setAttribute("aria-invalid", "true");
    error.textContent = message;
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + "Error");

    field.classList.remove("input-error");
    field.removeAttribute("aria-invalid");
    error.textContent = "";
}

const fieldIds = ["fullName", "email", "mobile", "program", "description"];

fieldIds.forEach(function (fieldId) {
    document.getElementById(fieldId).addEventListener("input", function () {
        clearError(fieldId);
        formMessage.textContent = "";
        formMessage.className = "form-message";
    });
});

inquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const program = document.getElementById("program").value;
    const description = document.getElementById("description").value.trim();

    fieldIds.forEach(function (fieldId) {
        clearError(fieldId);
    });

    formMessage.textContent = "";
    formMessage.className = "form-message";

    if (fullName === "") {
        showError("fullName", "Please enter your full name.");
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (email === "") {
        showError("email", "Please enter your email address.");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        showError("email", "Please enter a valid email address.");
        isValid = false;
    }

    const mobileNumber = mobile.replace(/[\s()-]/g, "");
    const mobilePattern = /^\+?[0-9]{10,15}$/;
    if (mobile === "") {
        showError("mobile", "Please enter your mobile number.");
        isValid = false;
    } else if (!mobilePattern.test(mobileNumber)) {
        showError("mobile", "Enter a valid mobile number with 10 to 15 digits.");
        isValid = false;
    }

    if (program === "") {
        showError("program", "Please select an academic program.");
        isValid = false;
    }

    if (description === "") {
        showError("description", "Please write your inquiry.");
        isValid = false;
    }

    if (isValid) {
        formMessage.textContent = "Thank you, " + fullName + ". Your inquiry has been validated successfully.";
        formMessage.classList.add("success");
    } else {
        formMessage.textContent = "Please correct the highlighted fields and try again.";
        formMessage.classList.add("error");
    }
});
