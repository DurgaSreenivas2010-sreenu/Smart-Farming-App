
const buttons = document.querySelectorAll("button");

// Weather Updates
buttons[0].addEventListener("click", function () {
    const location = prompt("Enter your village or city:");

    if (location) {
        alert("Weather information for " + location +
        " will be available when we connect a weather API.");
    }
});

// Crop Doctor
buttons[1].addEventListener("click", function () {
    const problem = prompt("Describe your crop problem:");

    if (problem) {
        alert("Your crop problem: " + problem +
        "\nAI Crop Doctor feature is under development.");
    }
});

// Market Prices
buttons[2].addEventListener("click", function () {
    const crop = prompt("Enter crop name:");

    if (crop) {
        alert("Market price information for " + crop +
        " will be available when we connect a market API.");
    }
});

// AI Farming Assistant
buttons[3].addEventListener("click", function () {
    const question = prompt("Ask your farming question:");

    if (question) {
        alert("Your question: " + question +
        "\nAI Farming Assistant is under development.");
    }
});
