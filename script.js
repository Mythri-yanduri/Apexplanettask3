// ===========================
// Image Carousel
// ===========================

const images = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
    "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?w=800"
];

let currentImage = 0;

const slider = document.getElementById("slider");
const next = document.getElementById("next");
const prev = document.getElementById("prev");

next.addEventListener("click", function () {

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    slider.src = images[currentImage];

});

prev.addEventListener("click", function () {

    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    slider.src = images[currentImage];

});

// Auto Slide every 3 seconds

setInterval(function () {

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    slider.src = images[currentImage];

}, 3000);


// ===========================
// Weather API
// ===========================

// Replace with your OpenWeather API Key

const apiKey = "14b8c34dec9dc8edb496d6eaa6b939b2";

const weatherButton = document.getElementById("weatherBtn");

weatherButton.addEventListener("click", function () {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)

        .then(function (response) {

            if (!response.ok) {
                throw new Error("City not found");
            }

            return response.json();

        })

        .then(function (data) {

            document.getElementById("result").innerHTML =

                `
                <h3>${data.name}</h3>

                <p><strong>Temperature:</strong> ${data.main.temp} °C</p>

                <p><strong>Weather:</strong> ${data.weather[0].main}</p>

                <p><strong>Humidity:</strong> ${data.main.humidity}%</p>

                <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
                `;

        })

        .catch(function () {

            document.getElementById("result").innerHTML =

                "<p>City not found. Please try again.</p>";

        });

});