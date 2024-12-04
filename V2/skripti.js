
        
let found = false;


const responseDiv = document.getElementById("response");
responseDiv.innerHTML = ""; // Tyhjennä aiempi vastaus

// Muutetaan sivun tyyliä sen mukaan, löytyikö hakusanoja
if (found) {
    document.body.style.backgroundColor = "green";  // Taustaväri vihreäksi, jos löytyi
    responseDiv.innerHTML = `<h1 class="yes">KYLLÄ!</h1>`;

    document.getElementById('kalle').style.display = 'block'; // Näytä Kalle
    document.getElementById('einari').style.display = 'none'; // Piilota Einari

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
    document.body.style.backgroundColor = "red";  // Taustaväri punaiseksi, jos ei löytynyt
    responseDiv.innerHTML = `<h1 class="no">EI</h1>`;
    document.getElementById('kalle').style.display = 'none'; // Piilota Kalle
    document.getElementById('einari').style.display = 'block'; // Näytä Einari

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
}

    