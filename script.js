let loginBtn = document.getElementById("loginBtn");

let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");

let userError = document.getElementById("userError");
let emailError = document.getElementById("emailError");
let passError = document.getElementById("passError");

loginBtn.addEventListener("click", function () {
    let valid = true;

    if (username.value.trim() === "") {
        userError.textContent = "Username is required";
        valid = false;
    } else {
        userError.textContent = "";
    }

    if (email.value.trim() === "") {
        emailError.textContent = "Email is required";
        valid = false;
    } else {
        emailError.textContent = "";
    }

    if (password.value.trim() === "") {
        passError.textContent = "Password is required";
        valid = false;
    } else {
        passError.textContent = "";
    }

    if (valid) {
        alert("Login successful! Welcome " + username.value);
        username.value = "";
        email.value = "";
        password.value = "";
    }
});

document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", () => {
        userError.textContent = "";
        emailError.textContent = "";
        passError.textContent = "";
    });
});
