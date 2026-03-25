from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os
import google.generativeai as genai
import json
from datetime import datetime
import requests
import math

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Simple file-based user storage
USERS_FILE = "users.json"

def load_users():
    """Load users from JSON file"""
    if os.path.exists(USERS_FILE):
        with open(USERS_FILE, 'r') as f:
            return json.load(f)
    return {}

def save_users(users):
    """Save users to JSON file"""
    with open(USERS_FILE, 'w') as f:
        json.dump(users, f)

# Configure Gemini API
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
model = genai.GenerativeModel('gemini-2.5-flash')

MODEL_LOADED = False
try:
    print("Loading Machine Learning models...")
    rf_model = joblib.load("disease_model.pkl")
    symptoms_list = joblib.load("symptoms_list.pkl")
    disease_info = joblib.load("disease_info.pkl")
    MODEL_LOADED = True
    print("Models loaded successfully!")
except Exception as e:
    print("WARNING: Could not load ML models.", e)

# ============================================================
# 🌐 Multi-Language Keyword Maps (Hindi & Tamil → English)
# ============================================================

HINDI_TO_ENGLISH = {
    # General
    "बुखार": "fever", "तेज बुखार": "fever", "ज्वर": "fever",
    "थकान": "fatigue", "थका": "fatigue", "थकावट": "fatigue",
    "कमज़ोरी": "weakness", "कमजोरी": "weakness",
    "ठंड लगना": "chills", "कंपकंपी": "chills",
    "पसीना": "sweating", "पसीना आना": "sweating",
    "शरीर दर्द": "body pain", "बदन दर्द": "body pain",
    "मांसपेशी दर्द": "muscle pain", "मांसपेशियों में दर्द": "muscle pain",
    "जोड़ों का दर्द": "joint pain", "जोड़ दर्द": "joint pain",
    "वज़न कम": "weight loss", "वजन कम होना": "weight loss",
    "वज़न बढ़ना": "weight gain", "मोटापा": "weight gain",
    # Head / Neuro
    "सिरदर्द": "headache", "सर दर्द": "headache",
    "चक्कर": "dizziness", "चक्कर आना": "dizziness",
    "बेहोशी": "fainting", "मूर्च्छा": "fainting",
    "भ्रम": "confusion", "भटकाव": "confusion",
    "याददाश्त": "memory loss", "भूलना": "memory loss",
    "कँपकँपी": "trembling", "हाथ कांपना": "trembling",
    "दौरा": "seizures", "दौरे": "seizures",
    "सुन्न": "numbness", "सुन्नता": "numbness",
    "झुनझुनी": "tingling sensation",
    "ध्यान नहीं": "difficulty concentrating",
    # Respiratory
    "खाँसी": "cough", "खांसी": "cough", "खाँस": "cough",
    "सूखी खाँसी": "dry cough", "सूखी खांसी": "dry cough",
    "गले में खराश": "sore throat", "गला दर्द": "sore throat",
    "बहती नाक": "runny nose", "नाक बहना": "runny nose",
    "नाक बंद": "nasal congestion",
    "छींक": "sneezing", "छींकना": "sneezing",
    "सांस फूलना": "shortness of breath", "सांस लेने में तकलीफ": "shortness of breath",
    "घरघराहट": "wheezing",
    "सीने में जकड़न": "chest tightness",
    "सांस लेने में कठिनाई": "difficulty breathing",
    # Chest / Heart
    "सीने में दर्द": "chest pain", "सीना दर्द": "chest pain",
    "दिल की धड़कन": "palpitations",
    "तेज़ दिल": "rapid heartbeat", "दिल तेज": "rapid heartbeat",
    "हाथ पैर ठंडे": "cold hands and feet",
    # Stomach
    "पेट दर्द": "stomach pain", "पेट में दर्द": "stomach pain",
    "मतली": "nausea", "जी मिचलाना": "nausea",
    "उल्टी": "vomiting",
    "दस्त": "diarrhea", "लूज मोशन": "diarrhea",
    "कब्ज़": "constipation", "कब्ज": "constipation",
    "पेट फूलना": "bloating",
    "भूख नहीं": "loss of appetite", "भूख न लगना": "loss of appetite",
    "सीने में जलन": "heartburn", "जलन": "heartburn",
    "अपच": "indigestion",
    "पेट में ऐंठन": "abdominal cramps",
    # Urinary
    "बार बार पेशाब": "frequent urination", "बार-बार पेशाब": "frequent urination",
    "पेशाब में जलन": "burning urination",
    "पेशाब में खून": "blood in urine",
    "गहरा पेशाब": "dark urine",
    # Skin
    "चकत्ते": "rash", "दाने": "rash",
    "खुजली": "itching",
    "शुष्क त्वचा": "dry skin", "रूखी त्वचा": "dry skin",
    "सूजन": "swelling",
    "लालिमा": "redness", "लाल": "redness",
    # Eyes / Ears
    "धुंधली दृष्टि": "blurred vision", "धुंधला दिखना": "blurred vision",
    "आँख में दर्द": "eye pain", "आंख दर्द": "eye pain",
    "कान में दर्द": "ear pain", "कान दर्द": "ear pain",
    "सुनाई नहीं": "hearing loss", "बहरापन": "hearing loss",
    "मुंह के छाले": "mouth ulcers",
    # Severe
    "तीव्र सीने में दर्द": "severe chest pain",
    "गंभीर निर्जलीकरण": "severe dehydration",
    "होश खोना": "loss of consciousness", "बेहोश": "loss of consciousness",
    "बोलने में कठिनाई": "difficulty speaking",
    "एक तरफ कमज़ोरी": "sudden weakness on one side",
}

TAMIL_TO_ENGLISH = {
    # General
    "காய்ச்சல்": "fever", "சூடு": "fever",
    "சோர்வு": "fatigue", "களைப்பு": "fatigue",
    "பலவீனம்": "weakness", "வலுவின்மை": "weakness",
    "குளிர் நடுக்கம்": "chills", "நடுக்கம்": "chills",
    "வியர்வை": "sweating", "வியர்க்கிறது": "sweating",
    "உடல் வலி": "body pain", "உடம்பு வலி": "body pain",
    "தசை வலி": "muscle pain",
    "மூட்டு வலி": "joint pain",
    "எடை இழப்பு": "weight loss",
    "எடை அதிகரிப்பு": "weight gain",
    # Head / Neuro
    "தலைவலி": "headache",
    "தலைசுற்றல்": "dizziness", "மயக்கம்": "dizziness",
    "மயக்கம்": "fainting", "நினைவிழப்பு": "fainting",
    "குழப்பம்": "confusion",
    "நினைவக இழப்பு": "memory loss", "மறதி": "memory loss",
    "நடுக்கு": "trembling",
    "வலிப்பு": "seizures",
    "உணர்வின்மை": "numbness",
    "கூச்ச உணர்வு": "tingling sensation",
    "கவனக்குறைவு": "difficulty concentrating",
    # Respiratory
    "இருமல்": "cough",
    "வறட்டு இருமல்": "dry cough",
    "தொண்டை வலி": "sore throat", "கழுத்து வலி": "sore throat",
    "மூக்கு ஒழுகுதல்": "runny nose",
    "மூக்கு அடைப்பு": "nasal congestion",
    "தும்மல்": "sneezing",
    "மூச்சுத் திணறல்": "shortness of breath", "கஷ்டமாக சுவாசிக்கிறேன்": "shortness of breath",
    "மூச்சு வாங்குதல்": "wheezing",
    "மார்பு இறுக்கம்": "chest tightness",
    "சுவாசிக்க சிரமம்": "difficulty breathing",
    # Chest / Heart
    "மார்பு வலி": "chest pain", "நெஞ்சு வலி": "chest pain",
    "இதயத் துடிப்பு": "palpitations",
    "வேகமான இதயம்": "rapid heartbeat",
    "கை கால் குளிர்ச்சி": "cold hands and feet",
    # Stomach
    "வயிற்று வலி": "stomach pain", "வயிறு வலிக்கிறது": "stomach pain",
    "குமட்டல்": "nausea", "வாந்தி வர": "nausea",
    "வாந்தி": "vomiting",
    "வயிற்றுப்போக்கு": "diarrhea",
    "மலச்சிக்கல்": "constipation",
    "வயிறு உப்பிசம்": "bloating",
    "பசியின்மை": "loss of appetite", "சாப்பிட பிடிக்கவில்லை": "loss of appetite",
    "நெஞ்செரிச்சல்": "heartburn",
    "அஜீரணம்": "indigestion",
    "வயிற்று வலிப்பு": "abdominal cramps",
    # Urinary
    "அடிக்கடி சிறுநீர்": "frequent urination",
    "சிறுநீரில் எரிச்சல்": "burning urination",
    "சிறுநீரில் இரத்தம்": "blood in urine",
    "இருண்ட சிறுநீர்": "dark urine",
    # Skin
    "தடிப்பு": "rash",
    "அரிப்பு": "itching",
    "வறண்ட தோல்": "dry skin",
    "வீக்கம்": "swelling",
    "சிவப்பு": "redness",
    # Eyes / Ears
    "மங்கலான பார்வை": "blurred vision",
    "கண் வலி": "eye pain",
    "காது வலி": "ear pain",
    "செவிடு": "hearing loss", "கேட்கவில்லை": "hearing loss",
    "வாய்ப் புண்": "mouth ulcers",
    # Severe
    "கடுமையான மார்பு வலி": "severe chest pain",
    "கடுமையான நீரிழப்பு": "severe dehydration",
    "சுயநினைவு இழப்பு": "loss of consciousness",
    "பேசுவதில் சிரமம்": "difficulty speaking",
    "ஒரு பக்கம் பலவீனம்": "sudden weakness on one side",
}


ENGLISH_TO_HINDI = {v: k for k, v in HINDI_TO_ENGLISH.items()}
ENGLISH_TO_TAMIL = {v: k for k, v in TAMIL_TO_ENGLISH.items()}

def translate_to_english(text: str) -> str:
    """Replace Hindi/Tamil symptom keywords with English equivalents."""
    result = text
    # Try longest matches first to avoid partial replacements
    all_maps = {**HINDI_TO_ENGLISH, **TAMIL_TO_ENGLISH}
    for native, english in sorted(all_maps.items(), key=lambda x: -len(x[0])):
        result = result.replace(native, english)
    return result

def translate_symptoms_list(symptoms: list, lang: str) -> list:
    if lang not in ['hi', 'ta']: return symptoms
    mapped = []
    dict_map = ENGLISH_TO_HINDI if lang == 'hi' else ENGLISH_TO_TAMIL
    for s in symptoms:
        mapped.append(dict_map.get(s.lower(), s.capitalize() if s.islower() else s))
    return mapped

def translate_report(disease, severity, rec, lang):
    if lang not in ['hi', 'ta']: return disease, severity, rec
    target_lang = "Hindi" if lang == 'hi' else "Tamil"
    prompt = f'Translate the following exact values to {target_lang}. Return ONLY a valid JSON object with keys "disease", "severity", and "recommendation".\n\nDisease: {disease}\nSeverity: {severity}\nRecommendation: {rec}'
    try:
        response = model.generate_content(prompt)
        text = response.text.replace('```json', '').replace('```', '').strip()
        data = json.loads(text)
        return data.get("disease", disease), data.get("severity", severity), data.get("recommendation", rec)
    except Exception as e:
        print(f"Translation Error: {e}")
        return disease, severity, rec


def analyze_symptoms_fallback(symptoms):
    return {"disease": "Insufficient Data", "severity": "Unknown", "confidence": 0,
            "recommendation": "Backend AI is offline."}


# ============================================================
# 🔐 AUTHENTICATION ROUTES
# ============================================================

@app.route('/api/auth/signup', methods=['POST'])
def signup():
    """User registration endpoint"""
    data = request.json
    
    if not data or 'email' not in data or 'password' not in data or 'name' not in data:
        return jsonify({"message": "Email, password, and name are required"}), 400
    
    email = data['email'].strip().lower()
    password = data['password'].strip()
    name = data['name'].strip()
    
    if len(password) < 6:
        return jsonify({"message": "Password must be at least 6 characters"}), 400
    
    if '@' not in email:
        return jsonify({"message": "Invalid email format"}), 400
    
    users = load_users()
    
    if email in users:
        return jsonify({"message": "Email already registered"}), 400
    
    # Store user (in production, hash the password!)
    users[email] = {
        "name": name,
        "password": password,
        "created_at": datetime.now().isoformat()
    }
    save_users(users)
    
    return jsonify({
        "message": "Account created successfully",
        "token": f"token_{email}_{datetime.now().timestamp()}",
        "user": {"email": email, "name": name}
    }), 201


@app.route('/api/auth/login', methods=['POST'])
def login():
    """User login endpoint"""
    data = request.json
    
    if not data or 'email' not in data or 'password' not in data:
        return jsonify({"message": "Email and password are required"}), 400
    
    email = data['email'].strip().lower()
    password = data['password'].strip()
    
    users = load_users()
    
    if email not in users:
        return jsonify({"message": "Invalid email or password"}), 401
    
    user = users[email]
    
    # In production, use proper password hashing (bcrypt, etc.)
    if user['password'] != password:
        return jsonify({"message": "Invalid email or password"}), 401
    
    return jsonify({
        "message": "Login successful",
        "token": f"token_{email}_{datetime.now().timestamp()}",
        "user": {"email": email, "name": user['name']}
    }), 200


@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    if not data or 'message' not in data:
        return jsonify({"reply": "I'm not sure what you're saying. Try describing your symptoms!"})

    user_message = data['message']

    try:
        # Prompt for Gemini to act as a health AI
        prompt = f"""You are a helpful health AI assistant. Respond to the user's message in a friendly, informative way.
        If they mention symptoms, provide general information and advise consulting a doctor.
        Keep responses concise and helpful. Always include a disclaimer that you're not a substitute for professional medical advice.

        User message: {user_message}"""

        response = model.generate_content(prompt)
        reply = response.text.strip()

        # Add disclaimer if not present
        if "disclaimer" not in reply.lower() and "not medical advice" not in reply.lower():
            reply += "\n\n*Disclaimer: This is not professional medical advice. Please consult a healthcare professional for personalized guidance.*"

        return jsonify({"reply": reply})

    except Exception as e:
        print(f"Gemini API Error: {str(e)}")
        return jsonify({"reply": "Sorry, I'm having trouble connecting to my AI brain right now. Please try again later or use the Symptoms page for analysis."})


@app.route('/api/analyze', methods=['POST'])
def analyze():
    data = request.json
    if not data or 'symptoms' not in data:
        return jsonify({"error": "No symptoms provided"}), 400

    symptoms = data.get('symptoms', [])
    if len(symptoms) == 0:
        return jsonify({"error": "Empty symptoms list"}), 400

    if MODEL_LOADED:
        # Translate any Hindi/Tamil keywords that may have slipped through
        symptoms_en = [translate_to_english(s.lower()) for s in symptoms]
        input_data = [1 if sym in symptoms_en else 0 for sym in symptoms_list]
        input_array = np.array(input_data).reshape(1, -1)

        prediction = rf_model.predict(input_array)[0]
        probabilities = rf_model.predict_proba(input_array)[0]
        confidence = round(max(probabilities) * 100, 1)

        if confidence < 40 or len(symptoms) == 1:
            return jsonify({
                "symptoms": symptoms,
                "user": data.get("user", "Anonymous"),
                "disease": "Insufficient Data",
                "severity": "Unknown",
                "confidence": confidence,
                "recommendation": "Insufficient confidence. Please add more symptoms to receive an accurate diagnosis."
            }), 200

        info = disease_info.get(prediction, {"severity": "Unknown", "recommendation": "Consult a healthcare provider."})

        lang = data.get("language", "en")
        symptoms_out = translate_symptoms_list(symptoms, lang)
        disease_out, severity_out, rec_out = translate_report(prediction, info["severity"], info["recommendation"], lang)

        response = {
            "symptoms": symptoms_out,
            "user": data.get("user", "Anonymous"),
            "disease": disease_out,
            "severity": severity_out,
            "confidence": confidence,
            "recommendation": rec_out
        }
    else:
        response = analyze_symptoms_fallback(symptoms)

    return jsonify(response), 200

@app.route('/api/hospitals', methods=['POST'])
def get_hospitals():
    data = request.json
    if not data or 'lat' not in data or 'lon' not in data:
        return jsonify({"error": "Latitude and longitude are required"}), 400
    
    lat = float(data['lat'])
    lon = float(data['lon'])
    radius = int(data.get('radius', 5000))
    
    # Overpass API query for hospitals and clinics
    overpass_url = "http://overpass-api.de/api/interpreter"
    query = f"""
    [out:json];
    (
      node["amenity"="hospital"](around:{radius},{lat},{lon});
      node["amenity"="clinic"](around:{radius},{lat},{lon});
    );
    out center;
    """
    try:
        resp = requests.post(overpass_url, data={'data': query}, timeout=10)
        resp.raise_for_status()
        elements = resp.json().get('elements', [])
        
        results = []
        for el in elements:
            tags = el.get('tags', {})
            name = tags.get('name', 'Medical Facility')
            f_lat = el.get('lat')
            f_lon = el.get('lon')
            if not f_lat or not f_lon: continue
            
            # Haversine formula for distance
            R = 6371  # Earth radius in km
            dLat = math.radians(f_lat - lat)
            dLon = math.radians(f_lon - lon)
            a = math.sin(dLat/2) * math.sin(dLat/2) + \
                math.cos(math.radians(lat)) * math.cos(math.radians(f_lat)) * \
                math.sin(dLon/2) * math.sin(dLon/2)
            c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
            distance = R * c
            
            maps_link = f"https://www.google.com/maps/search/?api=1&query={f_lat},{f_lon}"
            
            results.append({
                "name": name,
                "distance": round(distance, 1),
                "maps_link": maps_link,
                "lat": f_lat,
                "lon": f_lon
            })
            
        results.sort(key=lambda x: x['distance'])
        return jsonify({"hospitals": results[:10]}), 200 
        
    except Exception as e:
        print("Overpass API Error:", e)
        return jsonify({"error": "Could not fetch nearby hospitals"}), 500


if __name__ == '__main__':
    print("HealthAI Backend Initialized on Port 5000 (Multi-Language Support: EN/HI/TA)...")
    app.run(host='0.0.0.0', port=5000, debug=True)