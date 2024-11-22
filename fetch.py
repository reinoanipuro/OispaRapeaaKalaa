# fetch.py

import requests
import os

params = {
  'api_key': 'tt0uijeNOePk',
}
r = requests.get(
    'https://www.parsehub.com/api/v2/projects/tYTx6xRMJdVY/last_ready_run/data',
    params=params)

# Kirjoita väliaikaistiedostoon
temp_file = 'C:/temp/OispaRapeaaKalaa/OispaRapeaaKalaa.tmp.json'
final_file = 'C:/temp/OispaRapeaaKalaa/OispaRapeaaKalaa.json'

with open(temp_file, 'w', encoding='utf-8') as f:
    f.write(r.text)

# Poista vanha tiedosto, jos se on olemassa
if os.path.exists(final_file):
    os.remove(final_file)

# Nimeä väliaikaistiedosto lopulliseksi tiedostoksi
os.rename(temp_file, final_file)

