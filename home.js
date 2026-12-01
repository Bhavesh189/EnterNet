// EnterNet — home page: mobile drawer, catalogue search, saved preferences.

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

// Honour the "reduce motion" preference saved on the Settings page.
try {
    const settings = JSON.parse(localStorage.getItem("enternet.settings") || "{}");
    if (settings.reduceMotion) document.body.classList.add("reduce-motion");
} catch (error) {
    // A corrupt settings value must never break the page.
}

// Live search across every catalogue card (title and genre).
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
const cards = Array.from(document.querySelectorAll(".m1"));
const rows = Array.from(document.querySelectorAll("[data-row]"));

function runSearch() {
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
        const haystack = `${card.dataset.title} ${card.dataset.genre}`.toLowerCase();
        const match = !query || haystack.includes(query);
        card.style.display = match ? "" : "none";
        if (match) visible += 1;
    });

    // Hide a row entirely when none of its cards match.
    rows.forEach((row) => {
        const anyVisible = Array.from(row.querySelectorAll(".m1")).some(
            (card) => card.style.display !== "none"
        );
        row.style.display = anyVisible ? "" : "none";
    });

    noResults.hidden = visible !== 0;
    resultCount.textContent = query
        ? `${visible} title${visible === 1 ? "" : "s"} found`
        : "";
}

searchInput.addEventListener("input", runSearch);
