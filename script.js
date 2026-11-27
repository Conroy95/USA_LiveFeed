const streams = [
    { id: "q6qjQWJETVY", title: "Strawberry General Store (Hwy 108)", city: "Strawberry", state: "California", lat: 38.198, lon: -120.008 },
    { id: "M86efCDrI2s", title: "Telluride Main Street & Ajax Peak", city: "Telluride", state: "Colorado", lat: 37.937, lon: -107.812 },
    { id: "W0cQdnoFR3A", title: "River Retreat Lodge", city: "Swan Valley", state: "Idaho", lat: 43.453, lon: -111.346 },
    { id: "r-7zA9fAg1c", title: "Thistle Dew Cabin (Teton Valley)", city: "Victor / Driggs", state: "Idaho", lat: 43.602, lon: -111.111 },
    { id: "HXU3G-mrw2g", title: "Alpine Town Webcam", city: "Alpine", state: "Wyoming", lat: 43.165, lon: -111.012 },
    { id: "QDyspy8DUpU", title: "Alpine Valley RV Park", city: "Alpine", state: "Wyoming", lat: 43.168, lon: -111.015 },
    { id: "3UzgSRYzDEQ", title: "Hoback River @ Spotted Horse Ranch", city: "Bondurant", state: "Wyoming", lat: 43.284, lon: -110.668 },
    { id: "U2Zgr0nJxxg", title: "Flat Creek Inn Office", city: "Jackson", state: "Wyoming", lat: 43.498, lon: -110.755 },
    { id: "JVknJ-Ui8xQ", title: "Gather Restaurant + Bar", city: "Jackson", state: "Wyoming", lat: 43.479, lon: -110.763 },
    { id: "IfENy4khApE", title: "Jackson Hole Rodeo", city: "Jackson", state: "Wyoming", lat: 43.475, lon: -110.771 },
    { id: "1EiC9bvVGnk", title: "Jackson Hole Town Square", city: "Jackson", state: "Wyoming", lat: 43.479, lon: -110.762 },
    { id: "L6vwrxDc3TA", title: "Rustic Inn Creekside Resort", city: "Jackson", state: "Wyoming", lat: 43.485, lon: -110.758 },
    { id: "p2JxnMjLe78", title: "Snake River Brewing", city: "Jackson", state: "Wyoming", lat: 43.476, lon: -110.766 },
    { id: "Zj0pXlq2-jI", title: "Town Square - Northeast Cam", city: "Jackson", state: "Wyoming", lat: 43.480, lon: -110.761 },
    { id: "j-0fhrHzEiM", title: "EGVB - Grand Teton View", city: "Moose / Grand Teton", state: "Wyoming", lat: 43.658, lon: -110.716 },
    { id: "7Li473oJI30", title: "Lost Creek Ranch", city: "Moose / Grand Teton", state: "Wyoming", lat: 43.766, lon: -110.578 },
    { id: "0lPQ2vjNN7E", title: "Snake River Cabins", city: "Moose / Grand Teton", state: "Wyoming", lat: 43.655, lon: -110.718 },
    { id: "DyvzXyJ_fVg", title: "Togwotee Mountain Lodge", city: "Moran", state: "Wyoming", lat: 43.752, lon: -110.080 }
];

const gridEl = document.getElementById("video-grid");
const sortSelect = document.getElementById("sort-select");
const stateFilter = document.getElementById("state-filter");
const gridColsSelect = document.getElementById("grid-cols");
const screenModeSelect = document.getElementById("screen-mode");
const streamCountEl = document.getElementById("stream-count");
const mainTitleEl = document.getElementById("hud-main-title");
const secondScreenBtn = document.getElementById("open-second-screen");

// Check of dit venster geopend is als Monitor 2 via URL parameter (?screen=2)
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get("screen") === "2") {
    screenModeSelect.value = "screen2";
    mainTitleEl.textContent = "J.A.R.V.I.S. // MONITOR 02 [AUXILIARY GRID]";
    secondScreenBtn.style.display = "none";
}

function renderStreams() {
    const selectedState = stateFilter.value;
    const sortBy = sortSelect.value;
    const screenMode = screenModeSelect.value;

    let filtered = streams.filter(s => selectedState === "ALL" || s.state === selectedState);

    if (sortBy === "location") {
        filtered.sort((a, b) => a.state.localeCompare(b.state) || a.city.localeCompare(b.city) || a.title.localeCompare(b.title));
    } else if (sortBy === "west-east") {
        filtered.sort((a, b) => a.lon - b.lon);
    }

    // Behoud originele indexnummering voor duidelijkheid over 2 schermen
    let indexedStreams = filtered.map((stream, idx) => ({ ...stream, globalIndex: idx + 1 }));

    // Splits over Monitor 1 of Monitor 2
    const half = Math.ceil(indexedStreams.length / 2);
    if (screenMode === "screen1") {
        indexedStreams = indexedStreams.slice(0, half);
        mainTitleEl.textContent = "J.A.R.V.I.S. // MONITOR 01 [PRIMARY GRID]";
    } else if (screenMode === "screen2") {
        indexedStreams = indexedStreams.slice(half);
        mainTitleEl.textContent = "J.A.R.V.I.S. // MONITOR 02 [AUXILIARY GRID]";
    } else {
        mainTitleEl.textContent = "J.A.R.V.I.S. // TACTICAL SURVEILLANCE GRID";
    }

    streamCountEl.textContent = `SHOWING FEEDS: ${indexedStreams.length}`;
    gridEl.innerHTML = "";

    indexedStreams.forEach((stream) => {
        const card = document.createElement("article");
        card.className = "stream-card";
        card.innerHTML = `
            <div class="card-header">
                <span class="loc-badge">[${String(stream.globalIndex).padStart(2, '0')}] ${stream.state.toUpperCase()} // ${stream.city.toUpperCase()}</span>
                <span class="coords">${stream.lat.toFixed(2)}°N, ${Math.abs(stream.lon).toFixed(2)}°W</span>
            </div>
            <div class="video-wrapper">
                <iframe 
                    src="https://www.youtube.com/embed/${stream.id}?autoplay=1&mute=1&playsinline=1&rel=0" 
                    title="${stream.title}" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
            <div class="card-footer">
                <span class="cam-title" title="${stream.title}">${stream.title}</span>
                <a href="https://www.youtube.com/watch?v=${stream.id}" target="_blank" rel="noopener" class="ext-link">YT ↗</a>
            </div>
        `;
        gridEl.appendChild(card);
    });
}

// Open tweede venster voor Monitor 2 en zet Monitor 1 automatisch op streams 1-9
secondScreenBtn.addEventListener("click", () => {
    screenModeSelect.value = "screen1";
    renderStreams();

    const secondUrl = new URL(window.location.href);
    secondUrl.searchParams.set("screen", "2");
    window.open(secondUrl.toString(), "JarvisMonitor2", "width=2560,height=1440,left=2560,top=0");
});

// Event listeners
sortSelect.addEventListener("change", renderStreams);
stateFilter.addEventListener("change", renderStreams);
screenModeSelect.addEventListener("change", renderStreams);
gridColsSelect.addEventListener("change", (e) => {
    gridEl.className = `video-grid cols-${e.target.value}`;
});

// Live UTC Clock
function updateClock() {
    const now = new Date();
    document.getElementById("clock").textContent = now.toUTCString().split(" ")[4] + " UTC";
}
setInterval(updateClock, 1000);
updateClock();

// Initial render
renderStreams();
