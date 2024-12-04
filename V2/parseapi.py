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
keywords = ["rapeaa kalaa", "rapeita kalapaloja", "rapeaa yrttikalaa", "rapeaa seitifilettä"]
# Funktio, joka poimii ravintolan nimen URL:sta ja muotoilee sen oikein
def get_restaurant_name(url):
    path = urlparse(url).path
    restaurant_name = path.strip('/').split('/')[-1]
    words = restaurant_name.split('-')
    formatted_name = ' '.join([word.capitalize() for word in words])
    return formatted_name

# Muuttuja, joka kertoo löytyykö hakusanoja
found = False

# Lataa HTML-tiedosto, joka sisältää div id="content"
with open("index2.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f, "html.parser")

# Etsi 'content' div, johon lisätään uudet tiedot
content_div = soup.find("div", id="content")
if content_div:
    content_div.clear()  # Poistaa vanhan sisällön, jotta voidaan lisätä uudet tiedot

    found = False

    # Käydään läpi RSS-syötteet
    for rss_url in rss_urls:
        feed = feedparser.parse(rss_url)
        
        # Lisää uusi sisältö 'content' diviin
        for entry in feed.entries:
            if any(keyword.lower() in entry.title.lower() or keyword.lower() in entry.summary.lower() for keyword in keywords):
                found = True  # Jos löytyy hakusana, asetetaan found True
                restaurant_name = get_restaurant_name(entry.link)
                # Näytetään vain ravintolan nimi ja hakusana
                item_html = f"""
                <div class="menu-item">
                    <h2>{restaurant_name}</h2>
                    <p>{entry.summary}</p>
                </div>
                """
                
                content_div.append(BeautifulSoup(item_html, "html.parser"))
    
    if not found:
        no_results_html = "<p style='text-align: center;'>Tänään ei loiskahda, mutta huomenna voi taas kalat tiristä pannulla!</p>"
        content_div.append(BeautifulSoup(no_results_html, "html.parser"))

    with open("index2.html", "w", encoding="utf-8") as f:
        f.write(str(soup))
    

# Luodaan script.js tiedosto, joka käsittelee found-muuttujaa
with open("skripti.js", "w", encoding="utf-8") as js_file:
    js_file.write(f"""
        
let found = {str(found).lower()};\n

const responseDiv = document.getElementById("response");
responseDiv.innerHTML = ""; // Tyhjennä aiempi vastaus

// Muutetaan sivun tyyliä sen mukaan, löytyikö hakusanoja
if (found) {{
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
        muteButton.addEventListener('click', () => {{
            if (!isPlaying) {{
                // Aloita musiikin soitto ensimmäisen klikkauksen yhteydessä
                audio.play();
                isPlaying = true;
            }}
            if (isMuted) {{
                audio.muted = false; // Poista mykistys
                muteButton.textContent = '🔊 Mykistä';
            }} else {{
                audio.muted = true; // Mykistä
                muteButton.textContent = '🔇 Poista mykistys';
            }}
            isMuted = !isMuted; // Vaihda mykistystila
}});
}} else {{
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
    muteButton.addEventListener('click', () => {{
        if (!isPlaying) {{
            // Aloita musiikin soitto ensimmäisen klikkauksen yhteydessä
            audio.play();
            isPlaying = true;
        }}
        if (isMuted) {{
            audio.muted = false; // Poista mykistys
            muteButton.textContent = '🔊 Mykistä';
        }} else {{
            audio.muted = true; // Mykistä
            muteButton.textContent = '🔇 Poista mykistys';
        }}
        isMuted = !isMuted; // Vaihda mykistystila
    }});
}}

    """)

print(f"HTML-tiedosto on päivitetty. Found = {found}")



