
document.addEventListener("DOMContentLoaded", function () {

    const links = {
        "Plant Detection": "disease.html",
        "Crop Recommendation": "crop.html",
        "Market Prices": "market.html",
        "Weather": "weather.html",
        "Fertilizer": "technology.html"
    };

    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("click", () => {
            const name = card.querySelector("h3").innerText.trim();

            if (links[name]) {
                window.location.href = links[name];
            }
        });
    });

});
