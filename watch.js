// EnterNet — watch page: mobile drawer, title details from the catalogue,
// and the autoplay preference saved on the Settings page.

const CATALOG = {
    "the-batman": {
        title: "The Batman",
        year: 2022,
        genre: "Action · Crime",
        poster: "b.jpg",
        desc: "Two years into his war on crime, Batman ventures into Gotham City's underworld when a sadistic killer leaves a trail of cryptic clues aimed at the city's elite."
    },
    "kishkindhapuri": {
        title: "Kishkindhapuri",
        year: 2025,
        genre: "Horror · Mystery",
        poster: "l.jpg",
        desc: "A radio jockey and his crew spend a night inside a haunted village mansion, where every broadcast seems to wake something that was listening."
    },
    "antony": {
        title: "Antony",
        year: 2023,
        genre: "Action · Drama",
        poster: "p.jpg",
        desc: "A hardened enforcer raised in the world of crime must protect the family he has built when his past returns to settle its debts."
    },
    "junior": {
        title: "Junior",
        year: 2025,
        genre: "Drama · Family",
        poster: "t.jpg",
        desc: "A carefree young man from a wealthy family learns what responsibility means when his father's empire — and his own future — are put to the test."
    },
    "dna": {
        title: "DNA",
        year: 2025,
        genre: "Crime · Thriller",
        poster: "y.jpg",
        desc: "Two strangers' lives collide after a single night, unravelling a chain of events neither of them can escape."
    },
    "siren": {
        title: "Siren",
        year: 2024,
        genre: "Action · Thriller",
        poster: "movies1.jpg",
        desc: "An ambulance driver with a violent past is forced back into the world he left behind to protect the people he loves."
    }
};

// Mobile drawer.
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

// Load saved preferences (never let a corrupt value break the page).
let settings = {};
try {
    settings = JSON.parse(localStorage.getItem("enternet.settings") || "{}");
} catch (error) {
    settings = {};
}

// Fill in the title details from ?title=<slug>, falling back to The Batman.
const params = new URLSearchParams(window.location.search);
const slug = params.get("title");
const entry = CATALOG[slug] || CATALOG["the-batman"];
const currentSlug = CATALOG[slug] ? slug : "the-batman";

document.title = `${entry.title} — EnterNet`;
document.getElementById("titleHeading").textContent = entry.title;
document.getElementById("titleMeta").textContent = `${entry.year} · ${entry.genre}`;
document.getElementById("titleDesc").textContent = entry.desc;
document.getElementById("player").poster = entry.poster;

// Highlight the title currently playing in the "More like this" grid.
document.querySelectorAll(".moviesList .movie").forEach((card) => {
    if (card.getAttribute("href").includes(`title=${currentSlug}`)) {
        card.classList.add("current");
    }
});

// Autoplay next title: when the sample clip ends, move to the next title in
// the catalogue — but only if the viewer enabled it in Settings.
const player = document.getElementById("player");
player.addEventListener("ended", () => {
    if (!settings.autoplayNext) return;
    const slugs = Object.keys(CATALOG);
    const next = slugs[(slugs.indexOf(currentSlug) + 1) % slugs.length];
    window.location.href = `watch.html?title=${next}`;
});
