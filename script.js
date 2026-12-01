const feeds = [
    { id: "-UCI4W_6wAI", title: "Kingman BNSF West RailCam", city: "Kingman", state: "Arizona", lat: 35.189, lon: -114.053 },
    { id: "h8-J3JGU7g4", title: "Kingman BNSF PTZ RailCam", city: "Kingman", state: "Arizona", lat: 35.190, lon: -114.052 },
    { id: "pofGnqJbCBY", title: "Big Bear Lake Live", city: "Big Bear Lake", state: "California", lat: 34.243, lon: -116.911 },
    { id: "EO_1LWqsCNE", title: "Venice Beach Cam", city: "Los Angeles", state: "California", lat: 33.985, lon: -118.469 },
    { id: "iQ7XJDXYSMo", title: "Mori Point 4K Live", city: "Pacifica", state: "California", lat: 37.603, lon: -122.499 },
    { id: "_VqvVJfmyfs", title: "Treasure Island Cam", city: "San Francisco", state: "California", lat: 37.823, lon: -122.370 },
    { id: "q6qjQWJETVY", title: "Strawberry General Store", city: "Strawberry", state: "California", lat: 38.198, lon: -120.008 },
    { id: "yImwm-Wc8NA", title: "Boulder Cam (Pearl St)", city: "Boulder", state: "Colorado", lat: 40.015, lon: -105.270 },
    { id: "R3nGpwWDAHg", title: "Eye on Downtown Fort Morgan", city: "Fort Morgan", state: "Colorado", lat: 40.250, lon: -103.800 },
    { id: "SNvppiU1-IM", title: "Grand Avenue Bridge Camera", city: "Glenwood Springs", state: "Colorado", lat: 39.550, lon: -107.325 },
    { id: "7PxWJUSRCl8", title: "Grand Lake Town Park & RMNP", city: "Grand Lake", state: "Colorado", lat: 40.252, lon: -105.823 },
    { id: "M86efCDrI2s", title: "Telluride Main Street", city: "Telluride", state: "Colorado", lat: 37.937, lon: -107.812 },
    { id: "W0cQdnoFR3A", title: "River Retreat Lodge", city: "Swan Valley", state: "Idaho", lat: 43.453, lon: -111.346 },
    { id: "r-7zA9fAg1c", title: "Thistle Dew Cabin", city: "Victor / Driggs", state: "Idaho", lat: 43.602, lon: -111.111 },
    { id: "IvZ22jZgvOI", title: "Yellowstone River Cam", city: "Gardiner", state: "Montana", lat: 45.032, lon: -110.706 },
    { id: "p9-dnA-u4fA", title: "Deadwood Cam", city: "Deadwood", state: "South Dakota", lat: 44.376, lon: -103.729 },
    { id: "CrsA_VoL7Ac", title: "Campbell Street Cam", city: "Rapid City", state: "South Dakota", lat: 44.080, lon: -103.231 },
    { id: "rSEpoAdnKjQ", title: "Lake Powell Marina Cam", city: "Lake Powell", state: "Utah", lat: 36.935, lon: -111.454 },
    { id: "ymaZB3c3DT4", title: "Salt Lake Sunset", city: "Salt Lake City", state: "Utah", lat: 40.760, lon: -111.891 },
    { id: "08UBMud58ZE", title: "Red Hills Webcam", city: "St. George", state: "Utah", lat: 37.130, lon: -113.568 },
    { id: "HXU3G-mrw2g", title: "Alpine Town Webcam", city: "Alpine", state: "Wyoming", lat: 43.165, lon: -111.012 },
    { id: "QDyspy8DUpU", title: "Alpine Valley RV Park", city: "Alpine", state: "Wyoming", lat: 43.168, lon: -111.015 },
    { id: "3UzgSRYzDEQ", title: "Hoback River", city: "Bondurant", state: "Wyoming", lat: 43.284, lon: -110.668 },
    { id: "cavcN9tRJzE", title: "Dubois Town Camera", city: "Dubois", state: "Wyoming", lat: 43.533, lon: -109.633 },
    { id: "U2Zgr0nJxxg", title: "Flat Creek Inn", city: "Jackson", state: "Wyoming", lat: 43.498, lon: -110.755 },
    { id: "JVknJ-Ui8xQ", title: "Gather Restaurant", city: "Jackson", state: "Wyoming", lat: 43.479, lon: -110.763 },
    { id: "IfENy4khApE", title: "Jackson Hole Rodeo", city: "Jackson", state: "Wyoming", lat: 43.475, lon: -110.771 },
    { id: "1EiC9bvVGnk", title: "Jackson Hole Town Square", city: "Jackson", state: "Wyoming", lat: 43.479, lon: -110.762 },
    { id: "YALaT1P39xs", title: "Town Square North Cache", city: "Jackson", state: "Wyoming", lat: 43.480, lon: -110.762 },
    { id: "L6vwrxDc3TA", title: "Rustic Inn Resort", city: "Jackson", state: "Wyoming", lat: 43.485, lon: -110.758 },
    { id: "p2JxnMjLe78", title: "Snake River Brewing", city: "Jackson", state: "Wyoming", lat: 43.476, lon: -110.766 },
    { id: "Zj0pXlq2-jI", title: "Town Square Northeast", city: "Jackson", state: "Wyoming", lat: 43.481, lon: -110.760 },
    { id: "gicEyI_T8Hk", title: "Downtown Laramie Cam", city: "Laramie", state: "Wyoming", lat: 41.311, lon: -105.591 },
    { id: "j-0fhrHzEiM", title: "Grand Teton View (EGVB)", city: "Moose", state: "Wyoming", lat: 43.658, lon: -110.716 },
    { id: "7Li473oJI30", title: "Lost Creek Ranch", city: "Moose", state: "Wyoming", lat: 43.766, lon: -110.578 },
    { id: "0lPQ2vjNN7E", title: "Snake River Cabins", city: "Moose", state: "Wyoming", lat: 43.655, lon: -110.718 },
    { id: "DyvzXyJ_fVg", title: "Togwotee Mountain Lodge", city: "Moran", state: "Wyoming", lat: 43.752, lon: -110.080 }
];

const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
const MAX_ACTIVE = isMobile ? 2 : 6;

const matrix = document.getElementById("matrix");
const sectorFilter = document.getElementById("sector-filter");
const sortOrder = document.getElementById("sort-order");
const screenRole = document.getElementById("screen-role");
const gridDensity = document.getElementById("grid-density");
const feedCount = document.getElementById("feed-count");
const standbyBtn = document.getElementById("standby-btn");

if (isMobile) {
    screenRole.value = "single";
    document.getElementById("screen-role-wrap").style.display = "none";
    document.getElementById("grid-density-wrap").style.display = "none";
}

function updateCount() {
    const total = matrix.querySelectorAll(".feed-node").length;
    const live = matrix.querySelectorAll(".feed-node.live").length;
    feedCount.textContent = `${String(total).padStart(2, "0")} FEEDS // ${live}/${MAX_ACTIVE} LIVE`;
}

function deactivateNode(node) {
    if (!node) return;
    const frame = node.querySelector("iframe");
    if (frame) {
        frame.src = "about:blank";
        frame.remove();
    }
    node.classList.remove("live");
    const vp = node.querySelector(".viewport");
    const id = node.dataset.id;
    const title = node.dataset.title;
    if (vp && id) {
        vp.innerHTML = buildStandbyMarkup(id, title);
        vp.querySelector(".engage-btn").addEventListener("click", () => activateNode(node, { id, title }));
    }
    updateCount();
}

function activateNode(node, feed) {
    const vp = node.querySelector(".viewport");
    if (!vp || vp.querySelector("iframe")) return;

    const activeNodes = [...matrix.querySelectorAll(".feed-node.live")];
    while (activeNodes.length >= MAX_ACTIVE) {
        deactivateNode(activeNodes.shift());
    }

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${feed.id}?autoplay=1&mute=1&playsinline=1&rel=0`;
    iframe.title = feed.title;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;

    vp.innerHTML = "";
    vp.appendChild(iframe);
    node.classList.add("live");
    updateCount();
}

function buildStandbyMarkup(id, title) {
    return `
        <button type="button" class="engage-btn" title="Engage muted live feed: ${title}">
            <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="${title}" loading="lazy" decoding="async">
            <span class="hud-tag">ENGAGE [MUTE]</span>
        </button>
    `;
}

function renderMatrix() {
    matrix.querySelectorAll("iframe").forEach((f) => {
        f.src = "about:blank";
        f.remove();
    });
    matrix.innerHTML = "";
    matrix.className = `matrix cols-${isMobile ? "auto" : gridDensity.value}`;

    const sector = sectorFilter.value;
    let ordered = feeds
        .filter((f) => sector === "ALL" || f.state === sector)
        .map((f, idx) => ({ ...f, seq: idx + 1 }));

    if (sortOrder.value === "west-east") {
        ordered.sort((a, b) => a.lon - b.lon);
    } else {
        ordered.sort((a, b) =>
            a.state.localeCompare(b.state) ||
            a.city.localeCompare(b.city) ||
            a.title.localeCompare(b.title)
        );
    }

    const role = isMobile ? "single" : screenRole.value;
    if (role === "dual-left") {
        ordered = ordered.slice(0, 19);
    } else if (role === "dual-right") {
        ordered = ordered.slice(19);
    }

    const frag = document.createDocumentFragment();

    ordered.forEach((feed, i) => {
        const node = document.createElement("article");
        node.className = "feed-node";
        node.dataset.id = feed.id;
        node.dataset.title = feed.title;

        const coord = `${feed.lat.toFixed(2)}N ${Math.abs(feed.lon).toFixed(2)}W`;
        node.innerHTML = `
            <div class="node-hdr">
                <span class="sector-code">[${String(i + 1).padStart(2, "0")}] ${feed.state.toUpperCase()} // ${feed.city.toUpperCase()}</span>
                <span class="node-name" title="${feed.title}">${feed.title}</span>
                <a class="yt-tag" href="https://www.youtube.com/watch?v=${feed.id}" target="_blank" rel="noopener">YT</a>
            </div>
            <div class="viewport">
                ${buildStandbyMarkup(feed.id, feed.title)}
            </div>
            <div class="node-ftr">
                <span>${coord}</span>
                <span>MUTE</span>
            </div>
        `;

        node.querySelector(".engage-btn").addEventListener("click", () => activateNode(node, feed));
        frag.appendChild(node);
    });

    matrix.appendChild(frag);
    updateCount();
}

sectorFilter.addEventListener("change", renderMatrix);
sortOrder.addEventListener("change", renderMatrix);
screenRole.addEventListener("change", renderMatrix);
gridDensity.addEventListener("change", renderMatrix);
standbyBtn.addEventListener("click", renderMatrix);

renderMatrix();
