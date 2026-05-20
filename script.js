async function searchPlaces() {

    const response =
        await fetch("travel_recommendation_api.json");

    const data = await response.json();

    const keyword =
        document.getElementById("searchInput")
            .value
            .toLowerCase();

    const results =
        document.getElementById("results");

    results.innerHTML = "";


    // BEACH

    if (keyword.includes("beach")) {

        data.beaches.forEach(place => {

            results.innerHTML += createCard(place);

        });

    }


    // TEMPLE

    else if (keyword.includes("temple")) {

        data.temples.forEach(place => {

            results.innerHTML += createCard(place);

        });

    }


    // COUNTRY SEARCH

    else {

        data.countries.forEach(country => {

            if (
                country.name.toLowerCase().includes(keyword)
            ) {

                // TIMEZONE

                let timezone = "UTC";

                if (country.name === "Australia") {
                    timezone = "Australia/Sydney";
                }

                else if (country.name === "Japan") {
                    timezone = "Asia/Tokyo";
                }

                else if (country.name === "Brazil") {
                    timezone = "America/Sao_Paulo";
                }

                // CURRENT TIME

                const time =
                    new Date().toLocaleTimeString(
                        "en-US",
                        {
                            timeZone: timezone
                        }
                    );

                results.innerHTML += `
          <div class="time-box">
            Current Local Time (${timezone}): ${time}
          </div>
        `;

                // CITIES

                country.cities.forEach(city => {

                    results.innerHTML += createCard(city);

                });

            }

        });

    }

}


function createCard(place) {

    return `

    <div class="result-card">

      <img src="${place.imageUrl}">

      <div class="result-content">

        <h2>${place.name}</h2>

        <p>${place.description}</p>

        <button>
          Visit
        </button>

      </div>

    </div>

  `;
}


function clearResults() {

    document.getElementById("results").innerHTML = "";

    document.getElementById("searchInput").value = "";

}

function handleEnter(event) {

    if (event.key === "Enter") {
        searchPlaces();
    }

}