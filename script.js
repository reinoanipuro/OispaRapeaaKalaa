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
    const responseDiv = document.getElementById("response");
    contentDiv.innerHTML = ""; // Tyhjennä aiempi sisältö
    responseDiv.innerHTML = ""; // Tyhjennä aiempi vastaus

    let found = false;
    let resultHtml = "";

    const searchTerms = [
        "rapeaa kalaa",
        "rapeita kalapaloja",
        "rapeaa yrttikalaa",
        "rapeaa seitifilettä"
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
                <h2 class="ravintola">${restaurantName}</h2>
                <p class="ruoka">${ravintola.Ruoka.replace(/\n/g, "<br>")}</p>
            `;
            }
        }
    });

    // Päivitä KYLLÄ!/EI -vastaus ja taustaväri
    if (found) {
        responseDiv.innerHTML = `<h1 class="yes">KYLLÄ!</h1>`;
        document.body.style.backgroundColor = "green"; // Taustaväri vihreä
        // Luo uusi Audio-objekti
        const audio = new Audio('kyllä music.mp3');

        // Aseta äänenvoimakkuus (valinnainen)
        audio.volume = 0.25; // 50%

        // Toista musiikki automaattisesti
        audio.loop = true; // Toistetaan jatkuvasti
        audio.play();
        // Haetaan mykistyspainike
        const muteButton = document.getElementById('muteButton');

        // Alustetaan mykistystila
        let isMuted = true;
        let isPlaying = false;

        // Mykistyspainikkeen toiminnallisuus
        muteButton.addEventListener('click', () => {
            if (!isPlaying) {
                // Aloita musiikin soitto ensimmäisen klikkauksen yhteydessä
                audio.play();
                isPlaying = true;
            }
            if (isMuted) {
                audio.muted = false; // Poista mykistys
                muteButton.textContent = '🔊 Mykistä';
            } else {
                audio.muted = true; // Mykistä
                muteButton.textContent = '🔇 Poista mykistys';
            }
            isMuted = !isMuted; // Vaihda mykistystila
        });
    } else {
        responseDiv.innerHTML = `<h1 class="no">EI</h1>`;
        document.body.style.backgroundColor = "red"; // Taustaväri punainen
        // Luo uusi Audio-objekti
        const audio = new Audio('ei music.mp3');

        // Aseta äänenvoimakkuus (valinnainen)
        audio.volume = 0.25; // 50%

        // Toista musiikki automaattisesti
        audio.loop = true; // Toistetaan jatkuvasti
        audio.play();
        // Haetaan mykistyspainike
        const muteButton = document.getElementById('muteButton');

        // Alustetaan mykistystila
        let isMuted = false;

        // Mykistyspainikkeen toiminnallisuus
        muteButton.addEventListener('click', () => {
            if (isMuted) {
                audio.muted = false; // Poista mykistys
                muteButton.textContent = '🔊 Mykistä';
            } else {
                audio.muted = true; // Mykistä
                muteButton.textContent = '🔇 Poista mykistys';
            }
            isMuted = !isMuted; // Vaihda mykistystila
        });
    }
    
    // Tarkasta Nettisivun tila ja näytä oikea maskotti
    if (found) {
        responseDiv.innerHTML = `<h1 class="yes">KYLLÄ!</h1>`;
        document.getElementById('kalle').style.display = 'block'; // Näytä Kalle
        document.getElementById('einari').style.display = 'none'; // Piilota Einari
    } else {
        responseDiv.innerHTML = `<h1 class="no">EI</h1>`;
        document.getElementById('kalle').style.display = 'none'; // Piilota Kalle
        document.getElementById('einari').style.display = 'block'; // Näytä Einari
    }
    // Lisää ravintolat ja ruokalistat
    
    contentDiv.innerHTML = resultHtml
    
    if (!contentDiv.innerHTML.trim()) {
        // Piilota, jos ei ole sisältöä
        contentDiv.style.display = 'none';
    }
}

// Lataa data heti sivun latautuessa
fetchData();