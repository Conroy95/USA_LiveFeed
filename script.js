const streams = [
    { id: "q6qjQWJETVY", title: "Strawberry General Store", city: "Strawberry", state: "California", lon: -120.008 },
    { id: "yImwm-Wc8NA", title: "Boulder Cam (Pearl St & Flatirons)", city: "Boulder", state: "Colorado", lon: -105.270 },
    { id: "R3nGpwWDAHg", title: "Eye on Downtown Fort Morgan", city: "Fort Morgan", state: "Colorado", lon: -103.800 },
    { id: "SNvppiU1-IM", title: "Grand Avenue Bridge Camera", city: "Glenwood Springs", state: "Colorado", lon: -107.325 },
    { id: "7PxWJUSRCl8", title: "Grand Lake Town Park & RMNP", city: "Grand Lake", state: "Colorado", lon: -105.823 },
    { id: "M86efCDrI2s", title: "Telluride Main Street", city: "Telluride", state: "Colorado", lon: -107.812 },
    { id: "W0cQdnoFR3A", title: "River Retreat Lodge", city: "Swan Valley", state: "Idaho", lon: -111.346 },
    { id: "r-7zA9fAg1c", title: "Thistle Dew Cabin", city: "Victor / Driggs", state: "Idaho", lon: -111.111 },
    { id: "HXU3G-mrw2g", title: "Alpine Town Webcam", city: "Alpine", state: "Wyoming", lon: -111.012 },
    { id: "QDyspy8DUpU", title: "Alpine Valley RV Park", city: "Alpine", state: "Wyoming", lon: -111.015 },
    { id: "3UzgSRYzDEQ", title: "Hoback River", city: "Bondurant", state: "Wyoming", lon: -110.668 },
    { id: "U2Zgr0nJxxg", title: "Flat Creek Inn", city: "Jackson", state: "Wyoming", lon: -110.755 },
    { id: "JVknJ-Ui8xQ", title: "Gather Restaurant", city: "Jackson", state: "Wyoming", lon: -110.763 },
    { id: "IfENy4khApE", title: "Jackson Hole Rodeo", city: "Jackson", state: "Wyoming", lon: -110.771 },
    { id: "1EiC9bvVGnk", title: "Jackson Hole Town Square", city: "Jackson", state: "Wyoming", lon: -110.762 },
    { id: "L6vwrxDc3TA", title: "Rustic Inn Resort", city: "Jackson", state: "Wyoming", lon: -110.758 },
    { id: "p2JxnMjLe78", title: "Snake River Brewing", city: "Jackson", state: "Wyoming", lon: -110.766 },
    { id: "Zj0pXlq2-jI", title: "Town Square Northeast", city: "Jackson", state: "Wyoming", lon: -110.761 },
    { id: "j-0fhrHzEiM", title: "Grand Teton View (EGVB)", city: "Moose", state: "Wyoming", lon: -110.716 },
    { id: "7Li473oJI30", title: "Lost Creek Ranch", city: "Moose", state: "Wyoming", lon: -110.578 },
    { id: "0lPQ2vjNN7E", title: "Snake River Cabins", city: "Moose", state: "Wyoming", lon: -110.718 },
    { id: "DyvzXyJ_fVg", title: "Togwotee Mountain Lodge", city: "Moran", state: "Wyoming", lon: -110.080 }
];

const grid = document.getElementById("grid");
const stateFilter = document.getElementById("state-filter");
const sortSelect = document.getElementById("sort-select");
const colsSelect = document.getElementById("cols-select");
const counterEl = document.getElementById("counter");
const resetBtn = document.getElementById("reset-btn");

const blockedIds = new Set(JSON.parse(localStorage.getItem("jarvis_blocked_cams") || "[]"));
let ytApiReady = false;
let players = [];

function saveBlocked() {
    localStorage.setItem("jarvis_blocked_cams", JSON.stringify([...blockedIds]));
}

function updateCounter() {
    const visibleCards = grid.querySelectorAll(".card").length;
    counterEl.textContent = `ACTIEF: ${visibleCards}`;
}

function removeStreamCard(id, cardEl) {
    blockedIds.add(id);
    saveBlocked();
    if (cardEl && cardEl.parentNode) {
        cardEl.remove();
    }
    updateCounter();
}

function destroyPlayers() {
    players.forEach((p) => {
        try { p.destroy(); } catch (e) {}
    });
    players = [];
    grid.innerHTML = "";
}

function render() {
    destroyPlayers();
    grid.className = `grid cols-${colsSelect.value}`;

    const selectedState = stateFilter.value;
    let filtered = streams.filter((s) => {
        if (blockedIds.has(s.id)) return false;
        return selectedState === "ALL" || s.state === selectedState;
    });

    if (sortSelect.value === "west-east") {
        filtered.sort((a, b) => a.lon - b.lon);
    } else {
        filtered.sort((a, b) =>
            a.state.localeCompare(b.state) ||
            a.city.localeCompare(b.city) ||
            a.title.localeCompare(b.title)
        );
    }

    filtered.forEach((s, index) => {
        const card = document.createElement("div");
        card.className = "card";

        const playerId = `yt-player-${s.id}`;
        card.innerHTML = `
            <div class="card-top">
                <span class="loc">#${String(index + 1).padStart(2, "0")} ${s.state}, ${s.city}</span>
                <span class="cam-name" title="${s.title}">${s.title}</span>
                <button type="button" class="hide-btn" title="Verberg stream">✕</button>
            </div>
            <div class="video-box">
                <div id="${playerId}"></div>
            </div>
        `;

        card.querySelector(".hide-btn").addEventListener("click", () => {
            removeStreamCard(s.id, card);
        });

        grid.appendChild(card);

        if (ytApiReady) {
            createPlayer(s.id, playerId, card);
        }
    });

    updateCounter();
}

function createPlayer(videoId, elementId, cardEl) {
    const player = new YT.Player(elementId, {
        videoId: videoId,
        playerVars: {
            autoplay: 1,
            mute: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin
        },
        events: {
            onError: (event) => {
                if ([100, 101, 150].includes(event.data)) {
                    removeStreamCard(videoId, cardEl);
                }
            }
        }
    });
    players.push(player);
}

window.onYouTubeIframeAPIReady = function () {
    ytApiReady = true;
    render();
};

stateFilter.addEventListener("change", render);
sortSelect.addEventListener("change", render);
colsSelect.addEventListener("change", () => {
    grid.className = `grid cols-${colsSelect.value}`;
});

resetBtn.addEventListener("click", () => {
    blockedIds.clear();
    saveBlocked();
    render();
});

setTimeout(() => {
    if (!ytApiReady && window.YT && window.YT.Player) {
        ytApiReady = true;
        render();
    }
}, 1500);
