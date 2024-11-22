async function fetchData() {
    try {
        const response = await fetch("OispaRapeaaKalaa.json");
        if (!response.ok) {
            throw new Error("JSON-tiedoston lataaminen epäonnistui");
        }
        const data = await response.json();
        checkCrispyFish(data);
    } catch (error) {
        document.getElementById("content").innerHTML = `<p>Tapahtui virhe: ${error.message}</p>`;
    }
}

function getRestaurantNameFromUrl(url) {
    const restaurantNames = {
        "assarin-ullakko": "Assarin Ullakko",
        "delica": "Delica",
        "unican-kulma": "Unican Kulma",
        "deli-pharma": "Deli Pharma",
        "kisalli": "Kisälli",
        "linus": "Linus",
        "Macciavelli": "Macciavelli",
        "galilei": "Galilei",
        "Sigyn": "Sigyn",
        "piccu-maccia": "Piccu Maccia",
        "monttu-ja-mercatori": "Monttu ja Mercatori",
        "puutorin-nurkka": "Puutorin Nurkka",
        "fabrik-cafe": "Fabrik Cafe",
        "kaivomestari": "Kaivomestari",
        "dental": "Dental",
        "ruokakello": "Ruokakello",
        "kaffeli": "Kaffeli",
        "lemminkainen": "Lemminkäinen"
    };

    // Etsi nimi URL-osoitteesta
    for (const [key, name] of Object.entries(restaurantNames)) {
        if (url.includes(key)) {
            return name;
        }
    }
    return "Tuntematon ravintola"; // Palauta oletusnimi, jos ei löydy
}

function checkCrispyFish(data) {
    const contentDiv = document.getElementById("content");
    contentDiv.innerHTML = ""; // Tyhjennä aiempi sisältö

    let found = false;
    let resultHtml = "";

    const searchTerms = [
        "rapeaa kalaa",
        "rapeita kalapaloja",
        "rapeaa yrttikalaa"
    ];


    data.Ravintola.forEach(ravintola => {
        if (ravintola.Ruoka) {
            const ruokaText = ravintola.Ruoka.toLowerCase();

            // Tarkista, löytyykö jokin hakutermeistä
            const foundMatch = searchTerms.some(term => ruokaText.includes(term));

            if (foundMatch) {
                found = true;
                const restaurantName = getRestaurantNameFromUrl(ravintola.Ruoka_url || "");
                resultHtml += `
                <h2>${restaurantName}</h2>
                <p>${ravintola.Ruoka.replace(/\n/g, "<br>")}</p>
            `;
            }
        }
    });

    if (found) {
        contentDiv.innerHTML = `<h1 class="yes">KYLLÄ!</h1>${resultHtml}`;
    } else {
        contentDiv.innerHTML = `<h1 class="no">EI</h1>`;
    }

}

// Lataa data heti sivun latautuessa
fetchData();