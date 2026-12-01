// EnterNet — history page: mobile drawer and a working "clear history".

const navbar = document.getElementById("mnav");
const openButton = document.getElementById("bars");
const closeButton = document.getElementById("cross");

function setDrawer(open) {
    navbar.classList.toggle("active", open);
    openButton.hidden = open;
    closeButton.hidden = !open;
}

openButton.addEventListener("click", () => setDrawer(true));
closeButton.addEventListener("click", () => setDrawer(false));
navbar.addEventListener("click", (event) => {
    if (event.target.closest("a")) setDrawer(false);
});

// Clearing is remembered for this browser: a cleared history stays cleared
// on the next visit (demo data only — nothing leaves the device).
const historyList = document.getElementById("historyList");
const emptyState = document.getElementById("emptyState");
const clearButton = document.getElementById("clearHistoryBtn");

function showEmpty() {
    historyList.hidden = true;
    emptyState.hidden = false;
    clearButton.disabled = true;
    clearButton.style.opacity = "0.45";
    clearButton.style.cursor = "default";
}

if (localStorage.getItem("enternet.historyCleared") === "true") {
    showEmpty();
}

clearButton.addEventListener("click", () => {
    localStorage.setItem("enternet.historyCleared", "true");
    showEmpty();
});
