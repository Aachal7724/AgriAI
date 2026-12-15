
document.addEventListener("DOMContentLoaded", function () {

    const links = {
        "Plant Detection": "../Disease Detection/disease.html",
        "Crop Recommendation": "../Crop Recommendations/crop.html",
        "Market Prices": "../Tech and Market/market.html",
        "Weather": "../Tech and Market/weather.html",
        "Fertilizer": "../Tech and Market/technology.html"
    };

    document.querySelectorAll(".card").forEach(function(card) {
        card.addEventListener("click", function() {
            let name = card.querySelector("h3").innerText.trim();

            if (links[name]) {
                window.location.href = links[name];
            }
        });
    });

});
