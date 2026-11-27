const streams = [
    { id: "q6qjQWJETVY", title: "Strawberry General Store", city: "Strawberry", state: "California", lon: -120.008 },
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
const screenSelect = document.getElementById("screen-select");
const colsSelect = document.getElementById("cols-select");
const sortSelect = document.getElementById("sort-select");
const titleEl = document.getElementById("title");

function clearGridAndIframes() {
    grid.querySelectorAll("iframe").forEach((frame) => {
        frame.src = "about:blank";
        frame.remove();
    });
    grid.innerHTML = "";
}

function getSortedStreams() {
    const list = [...streams];
    if (sortSelect.value === "west-east") {
        list.sort((a, b) => a.lon - b.lon);
    } else {
        list.sort((a, b) =>
            a.state.localeCompare(b.state) ||
            a.city.localeCompare(b.city) ||
            a.title.localeCompare(b.title)
        );
    }
    return list.map((item, idx) => ({ ...item, num: idx + 1 }));
}

function render() {
    clearGridAndIframes();

    const sorted = getSortedStreams();
    const mode = screenSelect.value;

    let visible = sorted;
    if (mode === "left") {
        visible = sorted.slice(0, 9);
        titleEl.textContent = "J.A.R.V.I.S. // MONITOR 1 (1–9)";
    } else if (mode === "right") {
        visible = sorted.slice(9, 18);
        titleEl.textContent = "J.A.R.V.I.S. // MONITOR 2 (10–18)";
    } else {
        titleEl.textContent = "J.A.R.V.I.S. // ALLE LIVESTREAMS (1–18)";
    }

    grid.className = `grid cols-${colsSelect.value}`;

    visible.forEach((s) => {
        const card = document.createElement("div");
        card.className = "card";

        const top = document.createElement("div");
        top.className = "card-top";
        top.innerHTML = `
            <span class="loc">#${String(s.num).padStart(2, "0")} ${s.state}, ${s.city}</span>
            <span class="cam-name" title="${s.title}">${s.title}</span>
        `;

        const box = document.createElement("div");
        box.className = "video-box";

        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube.com/embed/${s.id}?autoplay=1&mute=1&playsinline=1&rel=0`;
        iframe.title = s.title;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;

        box.appendChild(iframe);
        card.appendChild(top);
        card.appendChild(box);
        grid.appendChild(card);
    });
}

screenSelect.addEventListener("change", render);
colsSelect.addEventListener("change", render);
sortSelect.addEventListener("change", render);

render();
