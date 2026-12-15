// Scan Button

const scanBtn = document.querySelector(".scan");

scanBtn.addEventListener("click", function () {

    scanBtn.innerHTML = "🔍 Scanning...";
    scanBtn.disabled = true;

    setTimeout(function () {

        document.getElementById("diseaseName").innerHTML = "Leaf Spot";
        document.getElementById("confidence").innerHTML = "97%";

        document.querySelector(".green").innerHTML = "🟡 Medium";

        scanBtn.innerHTML = "✅ Scan Completed";
        scanBtn.disabled = false;

    }, 2000);

});