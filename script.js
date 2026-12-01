const cams = [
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

const map = L.map("map", { zoomControl: true }).setView([40.5, -111.5], 5);
L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: "&copy; OpenStreetMap &copy; CARTO",
    maxZoom: 18
}).addTo(map);

const markerLayer = L.layerGroup().addTo(map);
const workspace = document.getElementById("workspace");
const displayModeSelect = document.getElementById("display-mode");
const stateSelect = document.getElementById("state-select");
const fitBtn = document.getElementById("fit-btn");
const countLabel = document.getElementById("count-label");
const camListEl = document.getElementById("cam-list");
const playerEmpty = document.getElementById("player-empty");
const playerActive = document.getElementById("player-active");
const frameWrap = document.getElementById("frame-wrap");
const camLocEl = document.getElementById("cam-loc");
const camTitleEl = document.getElementById("cam-title");
const camYtEl = document.getElementById("cam-yt");
const closeCamBtn = document.getElementById("close-cam");

const channel = "BroadcastChannel" in window ? new BroadcastChannel("jarvis_dual_screen") : null;
let activeId = null;

function applyDisplayMode(mode) {
    const effectiveMode = isMobile ? "single" : mode;
    if (isMobile) {
        displayModeSelect.value = "single";
        displayModeSelect.style.display = "none";
    }
    workspace.className = `workspace mode-${effectiveMode}`;
    setTimeout(() => map.invalidateSize(), 100);
}

function stopStream(broadcast = true) {
    activeId = null;
    frameWrap.innerHTML = "";
    playerActive.hidden = true;
    playerEmpty.hidden = false;
    document.querySelectorAll(".cam-item").forEach((el) => el.classList.remove("active"));
    if (broadcast && channel) {
        channel.postMessage({ type: "stop" });
    }
}

function selectCam(cam, broadcast = true) {
    activeId = cam.id;
    playerEmpty.hidden = true;
    playerActive.hidden = false;
    camLocEl.textContent = `${cam.state.toUpperCase()} // ${cam.city.toUpperCase()}`;
    camTitleEl.textContent = cam.title;
    camYtEl.href = `https://www.youtube.com/watch?v=${cam.id}`;

    frameWrap.innerHTML = `
        <iframe
            src="https://www.youtube.com/embed/${cam.id}?autoplay=1&mute=1&playsinline=1&rel=0"
            title="${cam.title}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen>
        </iframe>
    `;

    document.querySelectorAll(".cam-item").forEach((el) => {
        el.classList.toggle("active", el.dataset.id === cam.id);
    });

    if (broadcast && channel) {
        channel.postMessage({ type: "select", camId: cam.id });
    }
}

function renderAll() {
    const selected = stateSelect.value;
    const list = cams
        .filter((c) => selected === "ALL" || c.state === selected)
        .sort((a, b) => a.state.localeCompare(b.state) || a.city.localeCompare(b.city) || a.title.localeCompare(b.title));

    countLabel.textContent = `${list.length} CAMERA'S`;
    markerLayer.clearLayers();
    camListEl.innerHTML = "";

    const bounds = [];

    list.forEach((cam) => {
        bounds.push([cam.lat, cam.lon]);

        const marker = L.circleMarker([cam.lat, cam.lon], {
            radius: 7,
            color: "#00f0ff",
            weight: 2,
            fillColor: "#ffb830",
            fillOpacity: 0.9
        });
        marker.bindTooltip(`${cam.city} — ${cam.title}`);
        marker.on("click", () => {
            selectCam(cam, true);
            map.panTo([cam.lat, cam.lon]);
        });
        marker.addTo(markerLayer);

        const li = document.createElement("li");
        li.className = "cam-item" + (cam.id === activeId ? " active" : "");
        li.dataset.id = cam.id;
        li.innerHTML = `<span>${cam.title}</span><small>${cam.city}, ${cam.state}</small>`;
        li.addEventListener("click", () => {
            selectCam(cam, true);
            map.setView([cam.lat, cam.lon], Math.max(map.getZoom(), 7));
        });
        camListEl.appendChild(li);
    });

    if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [24, 24] });
    }
}

if (channel) {
    channel.onmessage = (event) => {
        const msg = event.data;
        if (!msg) return;
        if (msg.type === "select") {
            const found = cams.find((c) => c.id === msg.camId);
            if (found) selectCam(found, false);
        } else if (msg.type === "stop") {
            stopStream(false);
        } else if (msg.type === "state") {
            stateSelect.value = msg.state;
            stopStream(false);
            renderAll();
        }
    };
}

displayModeSelect.addEventListener("change", (e) => {
    applyDisplayMode(e.target.value);
});

stateSelect.addEventListener("change", () => {
    stopStream(true);
    renderAll();
    if (channel) channel.postMessage({ type: "state", state: stateSelect.value });
});

fitBtn.addEventListener("click", renderAll);
closeCamBtn.addEventListener("click", () => stopStream(true));

applyDisplayMode("single");
renderAll();
