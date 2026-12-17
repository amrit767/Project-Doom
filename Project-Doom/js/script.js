const releaseDate = new Date("2026-12-18T00:00:00+05:30").getTime();

function updateCountdown(){
    const now = new Date().getTime();
    const difference = releaseDate - now;

    if (difference <= 0){
        document.querySelector(".timer").innerHTML =
        "<h2> DOOMS DAY IS HERE </h2>";
        return;
    }
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference %(1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60)) / (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
