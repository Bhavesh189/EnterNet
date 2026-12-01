// EnterNet — sign-in page logic.
// Demo build: authentication is client-side only. The demo account below is
// intentionally public so anyone can try the product; nothing here is secure
// and no real credentials should ever be entered.

const DEMO_USERNAME = "bhavesh";
const DEMO_PASSWORD = "demonking";

const userInput = document.getElementById("user");
const passInput = document.getElementById("pass");
const loginBtn = document.getElementById("loginBtn");
const rememberCheckbox = document.getElementById("r");
const errorBox = document.getElementById("loginError");
const signUpLink = document.getElementById("signUpLink");

// Build the decorative background grid in JavaScript instead of shipping
// hundreds of empty divs in the HTML.
(function buildBackgroundGrid() {
    const grid = document.getElementById("bgGrid");
    if (!grid) return;
    const columns = Math.ceil(window.innerWidth / 120) || 12;
    const rows = Math.ceil(window.innerHeight / 90) || 9;
    const count = Math.min(columns * rows, 200);
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
        const cell = document.createElement("div");
        cell.className = "c";
        fragment.appendChild(cell);
    }
    grid.appendChild(fragment);
})();

function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
    passInput.setAttribute("aria-invalid", "true");
}

function clearError() {
    errorBox.textContent = "";
    errorBox.hidden = true;
    passInput.removeAttribute("aria-invalid");
}

function attemptLogin() {
    const username = userInput.value.trim().toLowerCase();
    const password = passInput.value.trim().toLowerCase();

    if (!username || !password) {
        showError("Enter your username and password to continue.");
        return;
    }

    // Only the username is remembered, never the password.
    if (rememberCheckbox.checked) {
        localStorage.setItem("enternet.username", username);
    } else {
        localStorage.removeItem("enternet.username");
    }

    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
        sessionStorage.setItem("enternet.signedIn", "true");
        window.location.href = "home.html";
    } else {
        showError("That username or password is incorrect. Use the demo account shown below.");
    }
}

loginBtn.addEventListener("click", attemptLogin);
[userInput, passInput].forEach((input) =>
    input.addEventListener("input", clearError)
);
document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") attemptLogin();
});

// "Sign up" is a demo shortcut: it fills in the public demo account so a
// visitor can enter with one click instead of typing the credentials.
signUpLink.addEventListener("click", (event) => {
    event.preventDefault();
    userInput.value = DEMO_USERNAME;
    passInput.value = DEMO_PASSWORD;
    rememberCheckbox.checked = true;
    clearError();
    loginBtn.focus();
});

window.addEventListener("DOMContentLoaded", () => {
    const savedUser = localStorage.getItem("enternet.username");
    if (savedUser) {
        userInput.value = savedUser;
        rememberCheckbox.checked = true;
        passInput.focus();
    }
});
