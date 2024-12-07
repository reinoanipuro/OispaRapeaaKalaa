        
let found = false;


// Alustetaan muuttujat
const responseDiv = document.getElementById("response");
const muteButton = document.getElementById('muteButton');
const kalleImage = document.getElementById('kalle');
const einariImage = document.getElementById('einari');

// Tyhjennetään aiempi vastaus
responseDiv.innerHTML = "";

// Musiikin asetukset ja toisto
const playAudio = (src, isMuted, volume = 0.25) => {
    const audio = new Audio(src);
    audio.volume = volume;
    audio.loop = true;
    audio.muted = isMuted;
    audio.play();

    // Mykistysnapin toiminnallisuus
    muteButton.addEventListener('click', () => {
        audio.muted = !audio.muted; // Vaihdetaan mykistystila
        muteButton.textContent = audio.muted ? '🔇' : '🔊'; // Vaihdetaan mykistysnappi
    });

    return audio;
};

// Asetetaan taustaväri ja vastauksen teksti
const setResponse = (isFound) => {
    if (isFound) {
        document.body.style.backgroundColor = "green";  // Taustaväri vihreäksi, jos löytyi hakusana
        responseDiv.innerHTML = `<h1 class="yes">KYLLÄ!</h1>`;  // Näytetään KYLLÄ!
        kalleImage.style.display = 'block';  // Näytetään Kalle
        einariImage.style.display = 'none';  // Piilotetaan Einari
        return playAudio('kyllä music.mp3', true);  // Soitetaan KYLLÄ-musiikki
    } else {
        document.body.style.backgroundColor = "red";  // Taustaväri punaiseksi, jos ei löytynyt
        responseDiv.innerHTML = `<h1 class="no">EI</h1>`;  // Näytetään EI!
        kalleImage.style.display = 'none';  // Piilotetaan Kalle
        einariImage.style.display = 'block';  // Näytetään Einari
        return playAudio('ei music.mp3', true);  // Soitetaan EI-musiikki
    }
};

let audio = setResponse(found);

    