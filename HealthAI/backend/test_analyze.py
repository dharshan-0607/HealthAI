import requests
url = "http://localhost:5000/api/analyze"
payload = {"symptoms": ["fever", "cough", "fatigue"], "language": "hi", "user": "Test"}
resp = requests.post(url, json=payload)
print(resp.json())
