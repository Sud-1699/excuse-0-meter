const excuses = [
    "I'm not feeling well",
    "Hii, my system is updating will take some time"
]

function generateExcuse() {
    const excuse = excuses[Math.floor(Math.random() * excuses.length)];
    document.getElementById("dynamic-excuse").textContent = excuse;
}

document.getElementById("generate-excuse").addEventListener("click", generateExcuse);