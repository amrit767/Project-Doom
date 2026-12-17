const gauntlet = document.getElementById("gauntlate-screen");
const snap = document.getElementById("snap-button");
const flash = document.getElementById("white-flash");
const scene = document.getElementById("final-scene");
const lines = [
    ["line-one", "YOU STOPPED THE INCURSION."],
    ["line-two", "But the real battle is yet to come..."],
    ["line-three", "Now go see how the real stuff happens."]
];

const bookingLink = "https://in.bookmyshow.com/";

function wait(ms) {

    return new Promise(resolve => setTimeout(resolve, ms));

}

async function typeText(id, text) {

    const element = document.getElementById(id);

    for (let char of text) {

        element.textContent += char;

        await wait(65);

    }

}

snap.addEventListener("click", async function() {

    snap.disabled = true;

    gauntlet.style.display = "none";

    flash.classList.add("flash");

    await wait(800);

    scene.classList.add("show");

    flash.classList.remove("flash");

    for (let line of lines) {

        await typeText(line[0], line[1]);

    }

    await wait(3000);

    scene.classList.add("glitch");

    await wait(800);

    window.location.href = bookingLink;

});
