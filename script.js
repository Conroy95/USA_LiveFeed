const streams = [
    // Arizona (3)
    { id: "-UCI4W_6wAI", title: "Kingman BNSF West RailCam", city: "Kingman", state: "Arizona", lon: -114.053 },
    { id: "h8-J3JGU7g4", title: "Kingman BNSF PTZ RailCam", city: "Kingman", state: "Arizona", lon: -114.053 },
    { id: "qX9IN8U_UUc", title: "I40 / I11 / US93 Roadwork", city: "Kingman", state: "Arizona", lon: -114.020 },

    // California (6)
    { id: "pofGnqJbCBY", title: "Big Bear Lake Live", city: "Big Bear Lake", state: "California", lon: -116.890 },
    { id: "EO_1LWqsCNE", title: "Venice Beach Cam", city: "Los Angeles", state: "California", lon: -118.474 },
    { id: "iQ7XJDXYSMo", title: "Mori Point 4K Live", city: "Pacifica", state: "California", lon: -122.499 },
    { id: "_VqvVJfmyfs", title: "Treasure Island Cam", city: "San Francisco", state: "California", lon: -122.371 },
    { id: "UCQivLGCx9c", title: "Pier 39 Live Cam", city: "San Francisco", state: "California", lon: -122.410 },
    { id: "q6qjQWJETVY", title: "Strawberry General Store", city: "Strawberry", state: "California", lon: -120.008 },

    // Colorado (6)
    { id: "yImwm-Wc8NA", title: "Boulder Cam (Pearl St)", city: "Boulder", state: "Colorado", lon: -105.270 },
    { id: "qSfz6dX-ibM", title: "Claire's Restaurant Live", city: "Estes Park", state: "Colorado", lon: -105.522 },
    { id: "R3nGpwWDAHg", title: "Eye on Downtown Fort Morgan", city: "Fort Morgan", state: "Colorado", lon: -103.800 },
    { id: "SNvppiU1-IM", title: "Grand Avenue Bridge Camera", city: "Glenwood Springs", state: "Colorado", lon: -107.325 },
    { id: "7PxWJUSRCl8", title: "Grand Lake Town Park & RMNP", city: "Grand Lake", state: "Colorado", lon: -105.823 },
    { id: "M86efCDrI2s", title: "Telluride Main Street", city: "Telluride", state: "Colorado", lon: -107.812 },

    // Idaho (2)
    { id: "W0cQdnoFR3A", title: "River Retreat Lodge", city: "Swan Valley", state: "Idaho", lon: -111.346 },
    { id: "r-7zA9fAg1c", title: "Thistle Dew Cabin", city: "Victor / Driggs", state: "Idaho", lon: -111.111 },

    // Montana (1)
    { id: "IvZ22jZgvOI", title: "Yellowstone River Cam", city: "Gardiner", state: "Montana", lon: -110.706 },

    // South Dakota (2)
    { id: "p9-dnA-u4fA", title: "Deadwood Cam", city: "Deadwood", state: "South Dakota", lon: -103.729 },
    { id: "CrsA_VoL7Ac", title: "Campbell Street Cam", city: "Rapid City", state: "South Dakota", lon: -103.231 },

    // Utah (3)
    { id: "rSEpoAdnKjQ", title: "Lake Powell Marina Cam", city: "Lake Powell", state: "Utah", lon: -111.454 },
    { id: "ymaZB3c3DT4", title: "Salt Lake Sunset", city: "Salt Lake City", state: "Utah", lon: -111.891 },
    { id: "08UBMud58ZE", title: "Red Hills Webcam", city: "St. George", state: "Utah", lon: -113.568 },

    // Wyoming (17)
    { id: "HXU3G-mrw2g", title: "Alpine Town Webcam", city: "Alpine", state: "Wyoming", lon: -111.012 },
    { id: "QDyspy8DUpU", title: "Alpine Valley RV Park", city: "Alpine", state: "Wyoming", lon: -111.015 },
    { id: "3UzgSRYzDEQ", title: "Hoback River", city: "Bondurant", state: "Wyoming", lon: -110.668 },
    { id: "cavcN9tRJzE", title: "Dubois Town Camera", city: "Dubois", state: "Wyoming", lon: -109.633 },
    { id: "U2Zgr0nJxxg", title: "Flat Creek Inn", city: "Jackson", state: "Wyoming", lon: -110.755 },
    { id: "JVknJ-Ui8xQ", title: "Gather Restaurant", city: "Jackson", state: "Wyoming", lon: -110.763 },
    { id: "IfENy4khApE", title: "Jackson Hole Rodeo", city: "Jackson", state: "Wyoming", lon: -110.771 },
    { id: "1EiC9bvVGnk", title: "Jackson Hole Town Square", city: "Jackson", state: "Wyoming", lon: -110.762 },
    { id: "YALaT1P39xs", title: "Town Square North Cache", city: "Jackson", state: "Wyoming", lon: -110.762 },
    { id: "L6vwrxDc3TA", title: "Rustic Inn Resort", city: "Jackson", state: "Wyoming", lon: -110.758 },
    { id: "p2JxnMjLe78", title: "Snake River Brewing", city: "Jackson", state: "Wyoming", lon: -110.766 },
    { id: "Zj0pXlq2-jI", title: "Town Square Northeast", city: "Jackson", state: "Wyoming", lon: -110.761 },
    { id: "gicEyI_T8Hk", title: "Downtown Laramie Cam", city: "Laramie", state: "Wyoming", lon: -105.591 },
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

// Wis oude blokkades van vorige versie en gebruik nieuw geheugen
localStorage.removeItem("jarvis_blocked_cams");
const hiddenIds = new Set(JSON.parse(localStorage.getItem("jarvis_hidden_v2") || "[]"));

function saveHidden() {
    localStorage.setItem("jarvis_hidden_v2", JSON.stringify([...hiddenIds]));
}

function updateCounter() {
    const count = grid.querySelectorAll(".card").length;
    counterEl.textContent = `ACTIEF: ${count}`;
}

function render() {
    grid.querySelectorAll("iframe").forEach((f) => {
        f.src = "about:blank";
        f.remove();
    });
    grid.innerHTML = "";
    grid.className = `grid cols-${colsSelect.value}`;

    const selectedState = stateFilter.value;
    let filtered = streams.filter((s) => {
        if (hiddenIds.has(s.id)) return false;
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

        card.innerHTML = `
            <div class="card-top">
                <span class="loc">#${String(index + 1).padStart(2, "0")} ${s.state}, ${s.city}</span>
                <span class="cam-name" title="${s.title}">${s.title}</span>
                <button type="button" class="hide-btn" title="Verwijder geblokkeerde/offline stream">✕</button>
            </div>
            <div class="video-box">
                <iframe
                    src="https://www.youtube.com/embed/${s.id}?autoplay=1&mute=1&playsinline=1&rel=0"
                    title="${s.title}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                </iframe>
            </div>
        `;

        card.querySelector(".hide-btn").addEventListener("click", () => {
            hiddenIds.add(s.id);
            saveHidden();
            const frame = card.querySelector("iframe");
            if (frame) frame.src = "about:blank";
            card.remove();
            updateCounter();
        });

        grid.appendChild(card);
    });

    updateCounter();
}

stateFilter.addEventListener("change", render);
sortSelect.addEventListener("change", render);
colsSelect.addEventListener("change", () => {
    grid.className = `grid cols-${colsSelect.value}`;
});

resetBtn.addEventListener("click", () => {
    hiddenIds.clear();
    saveHidden();
    render();
});

render();
