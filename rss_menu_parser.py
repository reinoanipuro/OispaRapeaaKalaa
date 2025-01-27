import feedparser
from bs4 import BeautifulSoup
from urllib.parse import urlparse

# RSS-syötteen URL
rss_urls = [
    "https://www.unica.fi/modules/MenuRss/MenuRss/CurrentDay?costNumber=1985&language=fi", # Delica
    "https://www.unica.fi/modules/MenuRss/MenuRss/CurrentDay?costNumber=1920&language=fi", # Assarin Ullakko
    "https://www.unica.fi/modules/MenuRss/MenuRss/CurrentDay?costNumber=2000&language=fi", # Linus
    "https://www.unica.fi/modules/MenuRss/MenuRss/CurrentDay?costNumber=1935&language=fi", # Lemminkäinen
    "https://www.unica.fi/modules/MenuRss/MenuRss/CurrentDay?costNumber=1900&language=fi" # Kisälli
]

# Määritellään avainsanat, joita etsitään
keywords = ["rapeaa kalaa", "rapeita kalapaloja", "rapeaa yrttikalaa", "rapeaa seitifilettä", "rapeita kalapuikkoja", "rapeaa siemenpaneroitua kalaa"]

# Muuttuja, joka kertoo löytyykö hakusanoja
found = False

# Lataa HTML-tiedosto, joka sisältää div id="content"
with open("index.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f, "html.parser")

# Etsi 'content' div, johon lisätään uudet tiedot
content_div = soup.find("div", id="content")
if content_div:
    content_div.clear()  # Poistaa vanhan sisällön, jotta voidaan lisätä uudet tiedot

    found = False

    # Käydään läpi RSS-syötteet
    for rss_url in rss_urls:
        feed = feedparser.parse(rss_url)
        
        restaurant_name = feed.channel.title
        # Lisää uusi sisältö 'content' diviin
        for entry in feed.entries:
            # Etsitään hakusana otsikosta ja tiivistelmästä
            matching_keywords = [
                keyword for keyword in keywords
                if keyword.lower() in entry.title.lower() or keyword.lower() in entry.summary.lower()
            ]
            
            if matching_keywords:  # Jos löytyy osuma hakusanoilla
                found = True
                # Käytetään ensimmäistä osumaa hakusanoista
                matched_keyword = matching_keywords[0]
                
                # Näytetään vain se hakusana, joka löytyy
                item_html = f"""
                <div class="menu-item">
                    <h2>{restaurant_name}</h2>
                    <p>{matched_keyword.capitalize()}</p>
                </div>
                """
                
                content_div.append(BeautifulSoup(item_html, "html.parser"))
    
    if not found:
        no_results_html = "<p style='text-align: center;'>Tänään ei loiskahda, mutta huomenna voi taas kalat tiristä pannulla!</p>"
        content_div.append(BeautifulSoup(no_results_html, "html.parser"))

    # Kirjoitetaan muutokset tiedostoon
    with open("index.html", "w", encoding="utf-8") as f:
        f.write(str(soup))

    

# Luodaan script.js tiedosto, joka käsittelee found-muuttujaa
with open("skripti.js", "w", encoding="utf-8") as js_file:
    js_file.write(f"""        
let found = {str(found).lower()};\n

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
const playAudio = (src) => {{
    // Luodaan audioobjekti
    audio = new Audio(src);
    audio.volume = 0.25;
    audio.loop = true;
    audio.muted = isMuted;  // Määritellään, onko ääni mykistetty vai ei
    audio.play().catch((error) => {{
        console.log("Virhe äänen toistossa: ", error);  // Virheenkäsittely
    }});
}};

// Funktio, joka määrittää sivun vastauksen ja värit
const setResponse = (isFound) => {{
    if (isFound) {{
        document.body.style.backgroundColor = "green";  // Taustaväri vihreäksi, jos hakusana löytyi
        responseDiv.innerHTML = `<h1 class="yes">KYLLÄ!</h1>`;  // Näytetään KYLLÄ!
        kalleImage.style.display = 'block';  // Näytetään Kalle
        einariImage.style.display = 'none'; // Piilotetaan Einari
        playAudio('kyllä music.mp3');  
    }} else {{
        document.body.style.backgroundColor = "red";  // Taustaväri punaiseksi, jos hakusanaa ei löytynyt
        responseDiv.innerHTML = `<h1 class="no">EI</h1>`;  // Näytetään EI!
        kalleImage.style.display = 'none';  // Piilotetaan Kalle
        einariImage.style.display = 'block';  // Näytetään Einari
        playAudio('ei music.mp3');  

    }}
}};

// Alustetaan äänen toisto, mutta pidetään mykistettynä


// MuteButtonin toiminnallisuus
muteButton.addEventListener('click', () => {{
    if (!isPlaying) {{
        // Aloita musiikin soitto ensimmäisen klikkauksen yhteydessä
        audio.play();
        isPlaying = true;
    }}
    if (isMuted) {{
        audio.muted = false; // Poista mykistys
        muteButton.textContent = '🔊';
    }} else {{
        audio.muted = true; // Mykistä
        muteButton.textContent = '🔇';
    }}
    isMuted = !isMuted; // Vaihda mykistystila
}});

// Käynnistetään vastaus aluksi oletusarvoisilla asetuksilla
setResponse(found);

    """)

print(f"HTML-tiedosto on päivitetty. Found = {found}")



