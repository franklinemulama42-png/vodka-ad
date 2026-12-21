
/* =====================================
   CHROME VODKA
   CINEMATIC COMMERCIAL ENGINE
===================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    const startButton = document.getElementById("startButton");
    const nextScene = document.getElementById("nextScene");

    if (!startButton || !nextScene) {
        console.error("Commercial elements not found.");
        return;
    }

    // START CINEMATIC EXPERIENCE

    startButton.addEventListener("click", function () {

        startButton.disabled = true;
        startButton.textContent = "EXPERIENCE STARTED";

        // Smooth cinematic transition

        nextScene.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        // Activate scene animation

        nextScene.classList.add("scene-active");

        console.log("Chrome Vodka commercial started.");

    });

    // SCENE REVEAL OBSERVER

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("scene-active");
            }

        });

    }, {
        threshold: 0.25
    });

    observer.observe(nextScene);

});
