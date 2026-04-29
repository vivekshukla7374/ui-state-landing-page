const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const strengthBar = document.getElementById("strengthBar");
const successMsg = document.getElementById("successMsg");

/* Submit */
form.addEventListener("submit", function (e) {
    e.preventDefault();

    checkName();
    checkEmail();
    checkPassword();

    if (
        nameInput.parentElement.classList.contains("success") &&
        emailInput.parentElement.classList.contains("success") &&
        passwordInput.parentElement.classList.contains("success")
    ) {
        successMsg.innerText = "✅ Registration Successful!";
        successMsg.style.color = "green";
    }
});

/* Real-time validation */
nameInput.addEventListener("input", checkName);
emailInput.addEventListener("input", checkEmail);
passwordInput.addEventListener("input", checkPassword);

/* Validation functions */
function checkName() {
    const value = nameInput.value.trim();
    if (value === "") {
        setError(nameInput, "Name is required");
    } else {
        setSuccess(nameInput);
    }
}

function checkEmail() {
    const value = emailInput.value.trim();
    if (value === "") {
        setError(emailInput, "Email is required");
    } else if (!isValidEmail(value)) {
        setError(emailInput, "Enter valid email");
    } else {
        setSuccess(emailInput);
    }
}

function checkPassword() {
    const value = passwordInput.value.trim();

    if (value === "") {
        setError(passwordInput, "Password is required");
        updateStrength(0);
    } else if (value.length < 6) {
        setError(passwordInput, "Minimum 6 characters");
        updateStrength(1);
    } else {
        setSuccess(passwordInput);
        updateStrength(calculateStrength(value));
    }
}

/* Helper functions */
function setError(input, message) {
    const formControl = input.parentElement;
    const small = formControl.querySelector("small");

    small.innerText = message;
    formControl.className = "form-control error";
}

function setSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = "form-control success";
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* Password toggle */
togglePassword.addEventListener("click", () => {
    passwordInput.type =
        passwordInput.type === "password" ? "text" : "password";
});

/* Strength logic */
function calculateStrength(password) {
    let strength = 0;

    if (password.length >= 6) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;

    return strength;
}

function updateStrength(level) {
    if (level === 0) {
        strengthBar.style.width = "0%";
    } else if (level === 1) {
        strengthBar.style.width = "33%";
        strengthBar.style.background = "red";
    } else if (level === 2) {
        strengthBar.style.width = "66%";
        strengthBar.style.background = "orange";
    } else {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
    }
}