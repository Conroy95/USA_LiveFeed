const feeds = [
    { id: "-UCI4W_6wAI", code: "AZ-01", title: "Kingman BNSF West RailCam", city: "Kingman", state: "Arizona", lat: 35.189, lon: -114.053 },
    { id: "h8-J3JGU7g4", code: "AZ-02", title: "Kingman BNSF PTZ RailCam", city: "Kingman", state: "Arizona", lat: 35.190, lon: -114.052 },
    { id: "pofGnqJbCBY", code: "CA-01", title: "Big Bear Lake Live", city: "Big Bear Lake", state: "California", lat: 34.243, lon: -116.911 },
    { id: "EO_1LWqsCNE", code: "CA-02", title: "Venice Beach Cam", city: "Los Angeles", state: "California", lat: 33.985, lon: -118.469 },
    { id: "iQ7XJDXYSMo", code: "CA-03", title: "Mori Point 4K Live", city: "Pacifica", state: "California", lat: 37.603, lon: -122.499 },
    { id: "_VqvVJfmyfs", code: "CA-04", title: "Treasure Island Cam", city: "San Francisco", state: "California", lat: 37.823, lon: -122.370 },
    { id: "q6qjQWJETVY", code: "CA-05", title: "Strawberry General Store", city: "Strawberry", state: "California", lat: 38.198, lon: -120.008 },
    { id: "yImwm-Wc8NA", code: "CO-01", title: "Boulder Cam (Pearl St)", city: "Boulder", state: "Colorado", lat: 40.015, lon: -105.270 },
    { id: "R3nGpwWDAHg", code: "CO-02", title: "Eye on Downtown Fort Morgan", city: "Fort Morgan", state: "Colorado", lat: 40.250, lon: -103.800 },
    { id: "SNvppiU1-IM", code: "CO-03", title: "Grand Avenue Bridge Camera", city: "Glenwood Springs", state: "Colorado", lat: 39.550, lon: -107.325 },
    { id: "7PxWJUSRCl8", code: "CO-04", title: "Grand Lake Town Park & RMNP", city: "Grand Lake", state: "Colorado", lat: 40.252, lon: -105.823 },
    { id: "M86efCDrI2s", code: "CO-05", title: "Telluride Main Street", city: "Telluride", state: "Colorado", lat: 37.937, lon: -107.812 },
    { id: "W0cQdnoFR3A", code: "ID-01", title: "River Retreat Lodge", city: "Swan Valley", state: "Idaho", lat: 43.453, lon: -111.346 },
    { id: "r-7zA9fAg1c", code: "ID-02", title: "Thistle Dew Cabin", city: "Victor / Driggs", state: "Idaho", lat: 43.602, lon: -111.111 },
    { id: "9SLt3AT0rXk", code: "KY-01", title: "La Grange Street Running PTZ RailCam", city: "La Grange", state: "Kentucky", lat: 38.407, lon: -85.379 },
    { id: "IvZ22jZgvOI", code: "MT-01", title: "Yellowstone River Cam", city: "Gardiner", state: "Montana", lat: 45.032, lon: -110.706 },
    { id: "p9-dnA-u4fA", code: "SD-01", title: "Deadwood Cam", city: "Deadwood", state: "South Dakota", lat: 44.376, lon: -103.729 },
    { id: "CrsA_VoL7Ac", code: "SD-02", title: "Campbell Street Cam", city: "Rapid City", state: "South Dakota", lat: 44.080, lon: -103.231 },
    { id: "rSEpoAdnKjQ", code: "UT-01", title: "Lake Powell Marina Cam", city: "Lake Powell", state: "Utah", lat: 36.935, lon: -111.454 },
    { id: "ymaZB3c3DT4", code: "UT-02", title: "Salt Lake Sunset", city: "Salt Lake City", state: "Utah", lat: 40.760, lon: -111.891 },
    { id: "08UBMud58ZE", code: "UT-03", title: "Red Hills Webcam", city: "St. George", state: "Utah", lat: 37.130, lon: -113.568 },
    { id: "HXU3G-mrw2g", code: "WY-01", title: "Alpine Town Webcam", city: "Alpine", state: "Wyoming", lat: 43.165, lon: -111.012 },
    { id: "QDyspy8DUpU", code: "WY-02", title: "Alpine Valley RV Park", city: "Alpine", state: "Wyoming", lat: 43.168, lon: -111.015 },
    { id: "3UzgSRYzDEQ", code: "WY-03", title: "Hoback River", city: "Bondurant", state: "Wyoming", lat: 43.284, lon: -110.668 },
    { id: "cavcN9tRJzE", code: "WY-04", title: "Dubois Town Camera", city: "Dubois", state: "Wyoming", lat: 43.533, lon: -109.633 },
    { id: "U2Zgr0nJxxg", code: "WY-05", title: "Flat Creek Inn", city: "Jackson", state: "Wyoming", lat: 43.498, lon: -110.755 },
    { id: "JVknJ-Ui8xQ", code: "WY-06", title: "Gather Restaurant", city: "Jackson", state: "Wyoming", lat: 43.479, lon: -110.763 },
    { id: "IfENy4khApE", code: "WY-07", title: "Jackson Hole Rodeo", city: "Jackson", state: "Wyoming", lat: 43.475, lon: -110.771 },
    { id: "1EiC9bvVGnk", code: "WY-08", title: "Jackson Hole Town Square", city: "Jackson", state: "Wyoming", lat: 43.479, lon: -110.762 },
    { id: "YALaT1P39xs", code: "WY-09", title: "Town Square North Cache", city: "Jackson", state: "Wyoming", lat: 43.480, lon: -110.762 },
    { id: "L6vwrxDc3TA", code: "WY-10", title: "Rustic Inn Resort", city: "Jackson", state: "Wyoming", lat: 43.485, lon: -110.758 },
    { id: "p2JxnMjLe78", code: "WY-11", title: "Snake River Brewing", city: "Jackson", state: "Wyoming", lat: 43.476, lon: -110.766 },
    { id: "Zj0pXlq2-jI", code: "WY-12", title: "Town Square Northeast", city: "Jackson", state: "Wyoming", lat: 43.481, lon: -110.760 },
    { id: "gicEyI_T8Hk", code: "WY-13", title: "Downtown Laramie Cam", city: "Laramie", state: "Wyoming", lat: 41.311, lon: -105.591 },
    { id: "j-0fhrHzEiM", code: "WY-14", title: "Grand Teton View (EGVB)", city: "Moose", state: "Wyoming", lat: 43.658, lon: -110.716 },
    { id: "7Li473oJI30", code: "WY-15", title: "Lost Creek Ranch", city: "Moose", state: "Wyoming", lat: 43.766, lon: -110.578 },
    { id: "0lPQ2vjNN7E", code: "WY-16", title: "Snake River Cabins", city: "Moose", state: "Wyoming", lat: 43.655, lon: -110.718 },
    { id: "DyvzXyJ_fVg", code: "WY-17", title: "Togwotee Mountain Lodge", city: "Moran", state: "Wyoming", lat: 43.752, lon: -110.080 }
];

const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
const MAX_ACTIVE = isMobile ? 2 : 6;

const grid = document.getElementById("grid");
const searchInput = document.getElementById("search-input");
const sectorSelect = document.getElementById("sector-select");
const standbyBtn = document.getElementById("standby-btn");
const statusBadge = document.getElementById("status-badge");

function updateStatus() {
    const total = grid.querySelectorAll(".target-card").length;
    const live = grid.querySelectorAll(".target-card.live").length;
    statusBadge.textContent = `${String(total).padStart(2, "0")} TARGETS // ${live}/${MAX_ACTIVE} LIVE`;
}

function buildThumbnail(feed) {
    return `
        <button type="button" class="engage-trigger" title="Engage muted live feed">
            <img
                src="https://i.ytimg.com/vi/${feed.id}/hqdefault.jpg"
                onerror="this.onerror=null;this.src='https://img.youtube.com/vi/${feed.id}/mqdefault.jpg';"
                alt="${feed.title}"
                loading="lazy"
                decoding="async"
            >
            <span class="engage-badge">▶ ENGAGE [MUTE]</span>
        </button>
    `;
}

function setStandby(card, feed) {
    const frame = card.querySelector("iframe");
    if (frame) {
        frame.src = "about:blank";
        frame.remove();
    }
    card.classList.remove("live");
    const statusText = card.querySelector(".live-state");
    if (statusText) statusText.textContent = "STANDBY // MUTE";

    const vp = card.querySelector(".viewport");
    vp.innerHTML = buildThumbnail(feed);
    vp.querySelector(".engage-trigger").addEventListener("click", () => engageFeed(card, feed));
    updateStatus();
}

function engageFeed(card, feed) {
    const vp = card.querySelector(".viewport");
    if (!vp || vp.querySelector("iframe")) return;

    const liveCards = [...grid.querySelectorAll(".target-card.live")];
    while (liveCards.length >= MAX_ACTIVE) {
        const oldest = liveCards.shift();
        const oldestFeed = feeds.find((f) => f.id === oldest.dataset.id);
        if (oldestFeed) setStandby(oldest, oldestFeed);
    }

    const originParam = window.location.origin && window.location.origin.startsWith("http")
        ? `&origin=${encodeURIComponent(window.location.origin)}`
        : "";

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${feed.id}?autoplay=1&mute=1&playsinline=1&rel=0${originParam}`;
    iframe.title = feed.title;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;

    vp.innerHTML = "";
    vp.appendChild(iframe);
    card.classList.add("live");

    const statusText = card.querySelector(".live-state");
    if (statusText) statusText.textContent = "● LIVE // MUTE";
    updateStatus();
}

function render() {
    grid.querySelectorAll("iframe").forEach((f) => {
        f.src = "about:blank";
        f.remove();
    });
    grid.innerHTML = "";

    const query = searchInput.value.trim().toLowerCase();
    const sector = sectorSelect.value;

    const matches = feeds.filter((f) => {
        const matchesSector = sector === "ALL" || f.state === sector;
        if (!matchesSector) return false;
        if (!query) return true;
        return (
            f.title.toLowerCase().includes(query) ||
            f.city.toLowerCase().includes(query) ||
            f.state.toLowerCase().includes(query) ||
            f.code.toLowerCase().includes(query)
        );
    });

    if (matches.length === 0) {
        grid.innerHTML = `<div class="empty-msg">NO TARGETS MATCHING QUERY</div>`;
        updateStatus();
        return;
    }

    const frag = document.createDocumentFragment();

    matches.forEach((feed) => {
        const card = document.createElement("article");
        card.className = "target-card";
        card.dataset.id = feed.id;

        const coords = `${feed.lat.toFixed(2)}N ${Math.abs(feed.lon).toFixed(2)}W`;
        card.innerHTML = `
            <div class="card-hdr">
                <span class="sector-tag">[${feed.code}] ${feed.city.toUpperCase()}</span>
                <span class="target-name" title="${feed.title}">${feed.title}</span>
                <button type="button" class="stop-node-btn" title="Zet op standby">✕</button>
            </div>
            <div class="viewport">
                ${buildThumbnail(feed)}
            </div>
            <div class="card-ftr">
                <span>${coords}</span>
                <span class="live-state">STANDBY // MUTE</span>
            </div>
        `;

        card.querySelector(".engage-trigger").addEventListener("click", () => engageFeed(card, feed));
        card.querySelector(".stop-node-btn").addEventListener("click", () => setStandby(card, feed));
        frag.appendChild(card);
    });

    grid.appendChild(frag);
    updateStatus();
}

searchInput.addEventListener("input", render);
sectorSelect.addEventListener("change", render);
standbyBtn.addEventListener("click", render);

render();
