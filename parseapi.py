# movies.py

from flask import Flask, render_template
import requests
import json

app = Flask(__name__, template_folder='.')

@app.route('/')
def homepage():
  params = {
    'api_key': 'tt0uijeNOePk',
  }
  r = requests.get(
      'https://www.parsehub.com/api/v2/projects/tYTx6xRMJdVY/last_ready_run/data',
      params=params)
  return render_template('index2.html', Ravintola=json.loads(r.text)['Ravintola'])

if __name__ == '__main__':
  app.run(host='0.0.0.0', debug=True)