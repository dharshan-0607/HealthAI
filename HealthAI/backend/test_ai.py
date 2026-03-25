import requests
import json

url = "http://localhost:5000/api/chat"

queries = [
    "I've been dealing with a terrible headache, nausea, and blurry vision today. What should I do?",
    "Suddenly feeling severe chest pain, and I have shortness of breath. Help!",
    "I'm feeling fatigued, I have a dry cough, low fever, and maybe body pain.",
    "Hey! I don't feel sick, just wanted to chat.",
    "My leg pain is really bad and I have joint pain too."
]

print("--- AI CONVERSATION TEST START ---")
for q in queries:
    print(f"\nUser: {q}")
    try:
        resp = requests.post(url, json={"message": q})
        data = resp.json()
        print(f"AI: {data['reply']}")
    except Exception as e:
        print(f"AI: [Error connecting to API] {e}")
print("\n--- AI CONVERSATION TEST END ---")
