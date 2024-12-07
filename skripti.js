let found = false;  // Aseta tämä arvo joko true tai false riippuen siitä, löytyikö hakusana

// Alustetaan muuttujat
const responseDiv = document.getElementById("response");
const muteButton = document.getElementById('muteButton');
const kalleImage = document.getElementById('kalle');
const einariImage = document.getElementById('einari');

// Tyhjennetään aiempi vastaus
responseDiv.innerHTML = "";

// Alustetaan muuttuja äänen toistamiseen
let audio;
let isMuted = true;  // Aluksi ääni on mykistetty
let isPlaying = false;

// Funktio äänen toistoon ja mykistämiseen
const playAudio = (src) => {
    // Luodaan audioobjekti
    audio = new Audio(src);
    audio.volume = 0.25;
    audio.loop = true;
    audio.muted = isMuted;  // Määritellään, onko ääni mykistetty vai ei
    audio.play().catch((error) => {
        console.log("Virhe äänen toistossa: ", error);  // Virheenkäsittely
    });
};

// Funktio, joka määrittää sivun vastauksen ja värit
const setResponse = (isFound) => {
    if (isFound) {
        document.body.style.backgroundColor = "green";  // Taustaväri vihreäksi, jos hakusana löytyi
        responseDiv.innerHTML = `<h1 class="yes">KYLLÄ!</h1>`;  // Näytetään KYLLÄ!
        kalleImage.style.display = 'block';  // Näytetään Kalle
        einariImage.style.display = 'none'; // Piilotetaan Einari
        playAudio('kyllä music.mp3');  
    } else {
        document.body.style.backgroundColor = "red";  // Taustaväri punaiseksi, jos hakusanaa ei löytynyt
        responseDiv.innerHTML = `<h1 class="no">EI</h1>`;  // Näytetään EI!
        kalleImage.style.display = 'none';  // Piilotetaan Kalle
        einariImage.style.display = 'block';  // Näytetään Einari
        playAudio('ei music.mp3');  

    }
};

// Alustetaan äänen toisto, mutta pidetään mykistettynä


// MuteButtonin toiminnallisuus
muteButton.addEventListener('click', () => {
    if (!isPlaying) {
        // Aloita musiikin soitto ensimmäisen klikkauksen yhteydessä
        audio.play();
        isPlaying = true;
    }
    if (isMuted) {
        audio.muted = false; // Poista mykistys
        muteButton.textContent = '🔊';
    } else {
        audio.muted = true; // Mykistä
        muteButton.textContent = '🔇';
    }
    isMuted = !isMuted; // Vaihda mykistystila
});

// Käynnistetään vastaus aluksi oletusarvoisilla asetuksilla
setResponse(found);
