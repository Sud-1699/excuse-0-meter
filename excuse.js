const excuses = [
    "I'm not feeling well",
    "Hii, my system is updating will take some time"
]

function getExcuse(index) {
    return excuses[index + 1] || "No Excuse Found !";
}

function generateExcuse() {
    const excuse = getExcuse(Math.floor(Math.random() * excuses.length));
    document.getElementById("dynamic-excuse").textContent = excuse;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { getExcuse };
}