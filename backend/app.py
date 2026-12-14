from flask import Flask, jsonify, request, session
import json
import os
from flask_cors import CORS
from auth import auth_bp
from database import get_db_connection

app = Flask(__name__)
app.secret_key = os.environ.get(
    "SECRET_KEY",
    "development-secret-change-before-deployment"
)

# Allow frontend to communicate with backend
CORS(
    app,
    supports_credentials=True,
    origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
)
app.register_blueprint(auth_bp)
# Load scholarship database
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

SCHOLARSHIP_FILE = os.path.join(
    BASE_DIR,
    "scholarships.json"
)

with open(SCHOLARSHIP_FILE, "r", encoding="utf-8") as file:
    scholarship_data = json.load(file)
    # Load government schemes database

GOVERNMENT_FILE = os.path.join(
    BASE_DIR,
    "government_schemes.json"
)
# Load medical assistance database

MEDICAL_FILE = os.path.join(
    BASE_DIR,
    "medical_assistance.json"
)

with open(MEDICAL_FILE, "r", encoding="utf-8") as file:
    medical_data = json.load(file)

with open(GOVERNMENT_FILE, "r", encoding="utf-8") as file:
    government_data = json.load(file)
    # CHECK ADMIN ACCESS
def require_admin():

    if "user_id" not in session:
        return jsonify({
            "status": "Error",
            "message": "Please log in first."
        }), 401

    connection = get_db_connection()

    try:
        user = connection.execute(
            "SELECT role FROM users WHERE id = ?",
            (session["user_id"],)
        ).fetchone()
    finally:
        connection.close()

    if user is None:
        session.clear()
        return jsonify({
            "status": "Error",
            "message": "User not found."
        }), 404

    if user["role"] != "admin":
        return jsonify({
            "status": "Error",
            "message": "Admin access required."
        }), 403

    return None


# SAVE UPDATED GOVERNMENT SCHEMES
def save_government_data():

    with open(GOVERNMENT_FILE, "w", encoding="utf-8") as file:
        json.dump(
            government_data,
            file,
            indent=2,
            ensure_ascii=False
        )
    # Load agriculture database

AGRICULTURE_FILE = os.path.join(
    BASE_DIR,
    "agriculture.json"
)

with open(AGRICULTURE_FILE, "r", encoding="utf-8") as file:
    agriculture_data = json.load(file)
    # Load translations database

TRANSLATIONS_FILE = os.path.join(
    BASE_DIR,
    "translations.json"
)

with open(TRANSLATIONS_FILE, "r", encoding="utf-8") as file:
    translations_data = json.load(file)
    # Translate scheme information



# Translate scheme information

def get_translated_item(item, language):

    import copy
    translated_item = copy.deepcopy(item)

    if language == "en":
        return translated_item

    item_id = item.get("id", "")

    if not item_id:
        item_id = normalize_text(item.get("name", ""))

    language_data = translations_data.get(language, {})
    translated_fields = language_data.get(item_id, {})

    translated_item.update(translated_fields)

    return translated_item
   



# HOME ROUTE - Check backend status
@app.route("/")
def home():
    return jsonify({
        "message": "AI Information Assistance System Backend is Running!",
        "district": "Yadgir",
        "status": "Success"
    })


# ==========================================
# CATEGORY APIs
# ==========================================

# 1. GET ALL CATEGORIES
@app.route("/api/categories", methods=["GET"])
def get_categories():

    return jsonify({
        "district": "Yadgir",
        "categories": [
            {
                "id": "scholarships",
                "name": "Scholarships"
            },
            {
                "id": "government",
                "name": "Government Schemes"
            },
            {
                "id": "medical",
                "name": "Medical Assistance"
            },
            {
                "id": "agriculture",
                "name": "Agriculture"
            }
        ],
        "status": "Success"
    })


# 2. GET ALL SCHOLARSHIPS
# 2. GET ALL SCHOLARSHIPS
@app.route("/api/scholarships", methods=["GET"])
def get_scholarships():

    language = request.args.get("lang", "en")

    if language not in ["en", "kn", "te", "hi"]:
        language = "en"

    scholarships = [
        get_translated_item(item, language)
        for item in scholarship_data["scholarships"]
    ]

    return jsonify({
        "district": "Yadgir",
        "category": "Scholarships",
        "data": scholarships,
        "total": len(scholarships),
        "language": language,
        "status": "Success"
    })



# 3. GET ALL GOVERNMENT SCHEMES
# 3. GET ALL GOVERNMENT SCHEMES
@app.route("/api/government", methods=["GET"])
def get_government_schemes():

    language = request.args.get("lang", "en")

    if language not in ["en", "kn", "te", "hi"]:
        language = "en"

    schemes = [
        get_translated_item(item, language)
        for item in government_data["government_information"]
    ]

    return jsonify({
        "district": "Yadgir",
        "category": "Government Schemes",
        "data": schemes,
        "total": len(schemes),
        "language": language,
        "status": "Success"
    })


# 4. GET MEDICAL ASSISTANCE
# 4. GET MEDICAL ASSISTANCE
@app.route("/api/medical", methods=["GET"])
def get_medical_assistance():

    language = request.args.get("lang", "en")

    if language not in ["en", "kn", "te", "hi"]:
        language = "en"

    services = [
        get_translated_item(item, language)
        for item in medical_data["medical_information"]
    ]

    return jsonify({
        "district": "Yadgir",
        "category": "Medical Assistance",
        "data": services,
        "total": len(services),
        "language": language,
        "status": "Success"
    })


# 5. GET AGRICULTURE INFORMATION
# 5. GET AGRICULTURE INFORMATION
@app.route("/api/agriculture", methods=["GET"])
def get_agriculture_information():

    language = request.args.get("lang", "en")

    if language not in ["en", "kn", "te", "hi"]:
        language = "en"

    agriculture_schemes = [
        get_translated_item(item, language)
        for item in agriculture_data["agriculture_information"]
    ]

    return jsonify({
        "district": "Yadgir",
        "category": "Agriculture",
        "data": agriculture_schemes,
        "total": len(agriculture_schemes),
        "language": language,
        "status": "Success"
    })

# ==========================================
# SEARCH API
# ==========================================

# ==========================================
# SEARCH API
# ==========================================

def normalize_text(value):
    return "".join(
        char.lower() for char in str(value)
        if char.isalnum()
    )


@app.route("/api/search", methods=["GET"])
def search_information():

    query = request.args.get("q", "").strip()

    if len(query) < 2:
        return jsonify({
            "status": "Error",
            "message": "Please enter at least 2 characters."
        }), 400

    search_query = normalize_text(query)

    databases = [
        ("Scholarships", scholarship_data["scholarships"]),
        ("Government Schemes", government_data["government_information"]),
        ("Medical Assistance", medical_data["medical_information"])
    ]

    results = []

    for category_name, records in databases:

        for item in records:

            searchable_fields = [
                item.get("id", ""),
                item.get("name", ""),
                item.get("category", ""),
                item.get("level", ""),
                item.get("description", ""),
                item.get("benefits", ""),
                item.get("eligibility", "")
            ]

            field_tokens = set()

            for field in searchable_fields:
                words = "".join(
                    char.lower() if char.isalnum() else " "
                    for char in str(field)
                ).split()

                field_tokens.update(words)

            query_tokens = query.lower().replace("-", " ").split()

            matches = all(
                token in field_tokens for token in query_tokens
            )

            if not matches and len(search_query) >= 4:
                matches = any(
                    search_query in normalize_text(field)
                    for field in searchable_fields
                )

            if matches:
                results.append({
                    "category": category_name,
                    "id": item.get("id", ""),
                    "name": item.get("name", ""),
                    "official_link": item.get("official_link", ""),
                    "details": item
                })

    return jsonify({
        "district": "Yadgir",
        "query": query,
        "total": len(results),
        "data": results,
        "status": "Success"
    })
    # ==========================================
# INDIVIDUAL SCHEME API
# ==========================================

@app.route("/api/scheme/<scheme_id>", methods=["GET"])
def get_individual_scheme(scheme_id):

    databases = [
        ("Scholarships", scholarship_data["scholarships"]),
        ("Government Schemes", government_data["government_information"]),
        ("Medical Assistance", medical_data["medical_information"])
    ]

    for category_name, records in databases:

        for item in records:

            item_id = item.get("id", "")

            if not item_id:
                item_id = normalize_text(item.get("name", ""))

            if item_id.lower() == scheme_id.lower():

                return jsonify({
                    "district": "Yadgir",
                    "category": category_name,
                    "data": item,
                    "status": "Success"
                })

    return jsonify({
        "status": "Error",
        "message": "Scheme not found."
    }), 404




# CHAT ROUTE - Handle chatbot questions
# Get scholarship information from database
def get_scholarship_information():

    scholarships = scholarship_data["scholarships"]

    result = "🎓 SCHOLARSHIP INFORMATION – YADGIR\n"
    result += "=" * 40 + "\n\n"

    for index, scholarship in enumerate(scholarships, 1):

        result += f"{index}. {scholarship['name']}\n"
        result += "-" * 40 + "\n\n"

        result += "🏛️ Scholarship Level:\n"
        result += scholarship["level"] + "\n\n"

        result += "📖 About the Scholarship:\n"
        result += scholarship["description"] + "\n\n"

        result += "✅ Eligibility:\n"
        result += scholarship["eligibility"] + "\n\n"

        result += "📄 Required Documents:\n"

        for document in scholarship["required_documents"]:
            result += "• " + document + "\n"

        result += "\n📝 How to Apply:\n"

        for step_number, step in enumerate(
            scholarship["application_process"], 1
        ):
            result += f"{step_number}. {step}\n"

        result += "\n🔗 Official Website:\n"
        result += scholarship["official_link"] + "\n\n"

        result += "=" * 40 + "\n\n"

    result += "⚠️ Please verify current eligibility and deadlines "
    result += "on the official government websites.\n"

    return result
    # Get government scheme information

def get_government_information(user_question=""):

    schemes = government_data["government_information"]
    question = user_question.lower()

    search_keywords = {
        "pm-kisan": ["pm-kisan", "pmkisan", "kisan"],
        "anna bhagya": ["anna bhagya", "annabhagya"],
        "seva sindhu": ["seva sindhu", "sevasindhu"]
    }

    for scheme_name, keywords in search_keywords.items():
        if any(word in question for word in keywords):
            schemes = [
                scheme for scheme in schemes
                if scheme_name in scheme["name"].lower()
            ]
            break

    result = "🏛️ GOVERNMENT SCHEMES – YADGIR\n"
    result += "=" * 40 + "\n\n"

    for index, scheme in enumerate(schemes, 1):

        result += f"{index}. {scheme['name']}\n"
        result += "-" * 40 + "\n\n"

        result += "📂 Category:\n"
        result += scheme["category"] + "\n\n"

        result += "🏛️ Government Level:\n"
        result += scheme["level"] + "\n\n"

        result += "📖 About the Scheme:\n"
        result += scheme["description"] + "\n\n"

        result += "🎁 Benefits:\n"
        result += scheme["benefits"] + "\n\n"

        result += "✅ Eligibility:\n"
        result += scheme["eligibility"] + "\n\n"

        result += "📄 Required Documents:\n"

        for document in scheme["required_documents"]:
            result += "• " + document + "\n"

        result += "\n📝 How to Apply:\n"

        for step_number, step in enumerate(
            scheme["application_process"], 1
        ):
            result += f"{step_number}. {step}\n"

        result += "\n🔗 Official Website:\n"
        result += scheme["official_link"] + "\n\n"

        result += "=" * 40 + "\n\n"

    result += "⚠️ Verify current eligibility and benefits "
    result += "on the official government websites.\n"

    return result
 # Get medical assistance information from database

def get_medical_information():

    medical_services = medical_data["medical_information"]

    result = "🏥 MEDICAL ASSISTANCE – YADGIR\n"
    result += "=" * 40 + "\n\n"

    for index, service in enumerate(medical_services, 1):

        result += f"{index}. {service['name']}\n"
        result += "-" * 40 + "\n\n"

        result += "📂 Category:\n"
        result += service["category"] + "\n\n"

        result += "🏛️ Government Level:\n"
        result += service["level"] + "\n\n"

        result += "📖 About the Scheme:\n"
        result += service["description"] + "\n\n"

        result += "🎁 Benefits:\n"
        result += service["benefits"] + "\n\n"

        result += "✅ Eligibility:\n"
        result += service["eligibility"] + "\n\n"

        result += "📄 Required Documents:\n"

        for document in service["required_documents"]:
            result += "• " + document + "\n"

        result += "\n📝 How to Apply:\n"

        for step_number, step in enumerate(
            service["application_process"], 1
        ):
            result += f"{step_number}. {step}\n"

        result += "\n🔗 Official Website:\n"
        result += service["official_link"] + "\n\n"

        result += "=" * 40 + "\n\n"

    return result   
@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    if not data or "message" not in data:
        return jsonify({
            "error": "Please provide a message."
        }), 400

    message = data["message"].strip()
    language = data.get("language", "en")

    if not message:
        return jsonify({
            "error": "Message cannot be empty."
        }), 400

    question = message.lower()

    # Identify question topic
    if any(word in question for word in [
        "scholarship", "ವಿದ್ಯಾರ್ಥಿವೇತನ", "స్కాలర్‌షిప్", "छात्रवृत्ति"
    ]):
        topic = "scholarship"

    elif any(word in question for word in [
        "hospital", "hospitals",
        "medical", "health", "healthcare",
        "ayushman", "arogya karnataka",
        "treatment", "doctor",
        "ಆಸ್ಪತ್ರೆ", "ಆರೋಗ್ಯ",
        "ఆసుపత్రి", "ఆరోగ్యం",
        "अस्पताल", "स्वास्थ्य"
    ]):
        topic = "medical"

    elif any(word in question for word in [
        "agriculture", "farmer", "farming", "ಕೃಷಿ",
        "రైతు", "వ్యవసాయం", "किसान"
    ]):
        topic = "agriculture"

    elif any(word in question for word in [
    "scheme", "schemes",
    "government", "yojana",
    "pm-kisan", "pmkisan",
    "anna bhagya", "seva sindhu",
    "ಯೋಜನೆ", "పథకం", "योजना"
    ]):
        topic = "government"

    else:
        topic = "general"

    # Responses in supported languages
    responses = {

        "en": {
            "scholarship": "You are asking about scholarships. I can help you understand eligibility, required documents and application procedures. Verified Yadgir district scholarship information will be added to our database.",
            "medical": "You are asking about medical assistance. We aim to provide information about healthcare schemes and government hospitals in Yadgir.",
            "agriculture": "You are asking about agriculture. We aim to provide information about farmer welfare schemes, subsidies and crop insurance.",
            "government": "You are asking about government schemes. I can help explain eligibility, benefits and application procedures.",
            "general": "Welcome to Yadgir Citizen Assistant! You can ask me about scholarships, government schemes, medical assistance and agriculture."
        },

        "kn": {
            "scholarship": "ನೀವು ವಿದ್ಯಾರ್ಥಿವೇತನದ ಬಗ್ಗೆ ಕೇಳುತ್ತಿದ್ದೀರಿ. ಅರ್ಹತೆ, ಅಗತ್ಯ ದಾಖಲೆಗಳು ಮತ್ತು ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆಯ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
            "medical": "ನೀವು ವೈದ್ಯಕೀಯ ಸಹಾಯದ ಬಗ್ಗೆ ಕೇಳುತ್ತಿದ್ದೀರಿ. ಆರೋಗ್ಯ ಯೋಜನೆಗಳು ಮತ್ತು ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
            "agriculture": "ನೀವು ಕೃಷಿಯ ಬಗ್ಗೆ ಕೇಳುತ್ತಿದ್ದೀರಿ. ರೈತರ ಯೋಜನೆಗಳು, ಸಹಾಯಧನ ಮತ್ತು ಬೆಳೆ ವಿಮೆಯ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತೇನೆ.",
            "government": "ನೀವು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳುತ್ತಿದ್ದೀರಿ. ಅರ್ಹತೆ ಮತ್ತು ಪ್ರಯೋಜನಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತೇನೆ.",
            "general": "ಯಾದಗಿರಿ ನಾಗರಿಕ ಸಹಾಯಕರಿಗೆ ಸ್ವಾಗತ! ವಿದ್ಯಾರ್ಥಿವೇತನ, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ವೈದ್ಯಕೀಯ ಸಹಾಯ ಮತ್ತು ಕೃಷಿಯ ಬಗ್ಗೆ ಕೇಳಬಹುದು."
        },

        "te": {
            "scholarship": "మీరు స్కాలర్‌షిప్‌ల గురించి అడుగుతున్నారు. అర్హత, అవసరమైన పత్రాలు మరియు దరఖాస్తు విధానం గురించి సహాయం చేస్తాను.",
            "medical": "మీరు వైద్య సహాయం గురించి అడుగుతున్నారు. ఆరోగ్య పథకాలు మరియు ప్రభుత్వ ఆసుపత్రుల గురించి సమాచారం అందిస్తాను.",
            "agriculture": "మీరు వ్యవసాయం గురించి అడుగుతున్నారు. రైతు పథకాలు, సబ్సిడీలు మరియు పంట బీమా గురించి సమాచారం అందిస్తాను.",
            "government": "మీరు ప్రభుత్వ పథకాల గురించి అడుగుతున్నారు. అర్హత మరియు ప్రయోజనాల గురించి వివరిస్తాను.",
            "general": "యాదగిరి పౌర సహాయకుడికి స్వాగతం! స్కాలర్‌షిప్‌లు, ప్రభుత్వ పథకాలు, వైద్య సహాయం మరియు వ్యవసాయం గురించి అడగండి."
        },

        "hi": {
            "scholarship": "आप छात्रवृत्ति के बारे में पूछ रहे हैं। मैं पात्रता, आवश्यक दस्तावेज़ और आवेदन प्रक्रिया समझाने में मदद कर सकता हूँ।",
            "medical": "आप चिकित्सा सहायता के बारे में पूछ रहे हैं। मैं स्वास्थ्य योजनाओं और सरकारी अस्पतालों की जानकारी देने में मदद कर सकता हूँ।",
            "agriculture": "आप कृषि के बारे में पूछ रहे हैं। मैं किसान योजनाओं, सब्सिडी और फसल बीमा की जानकारी दे सकता हूँ।",
            "government": "आप सरकारी योजनाओं के बारे में पूछ रहे हैं। मैं पात्रता और लाभ समझाने में मदद कर सकता हूँ।",
            "general": "यादगीर नागरिक सहायक में आपका स्वागत है! छात्रवृत्ति, सरकारी योजनाओं, चिकित्सा सहायता और कृषि के बारे में पूछें।"
        }
    }

    if language not in responses:
        language = "en"

    if topic == "scholarship":

        reply = get_scholarship_information()

    elif topic == "government":

        reply = get_government_information(message)

    elif topic == "medical":

        reply = get_medical_information()

    else:

        reply = responses[language][topic]

    return jsonify({
        "district": "Yadgir",
        "user_message": message,
        "topic": topic,
        "reply": reply,
        "status": "Success"
    })


# ==========================================
# ADMIN SCHEME MANAGEMENT APIs
# ==========================================

# 1. VIEW ALL GOVERNMENT SCHEMES (ADMIN)
@app.route("/api/admin/schemes", methods=["GET"])
def admin_get_schemes():

    error = require_admin()
    if error:
        return error

    return jsonify({
        "status": "Success",
        "total": len(government_data["government_information"]),
        "data": government_data["government_information"]
    })


# 2. ADD A NEW GOVERNMENT SCHEME
@app.route("/api/admin/schemes", methods=["POST"])
def admin_add_scheme():

    error = require_admin()
    if error:
        return error

    data = request.get_json()

    if not isinstance(data, dict):
        return jsonify({
            "status": "Error",
            "message": "Invalid scheme data."
        }), 400

    required_fields = [
        "id", "name", "category", "level",
        "description", "benefits", "eligibility",
        "required_documents", "application_process",
        "official_link"
    ]

    for field in required_fields:
        if field not in data or data[field] in ("", None):
            return jsonify({
                "status": "Error",
                "message": f"{field} is required."
            }), 400

    if not isinstance(data["required_documents"], list):
        return jsonify({
            "status": "Error",
            "message": "Required documents must be a list."
        }), 400

    if not isinstance(data["application_process"], list):
        return jsonify({
            "status": "Error",
            "message": "Application process must be a list."
        }), 400

    scheme_id = str(data["id"]).strip().upper()

    schemes = government_data["government_information"]

    if any(s["id"].upper() == scheme_id for s in schemes):
        return jsonify({
            "status": "Error",
            "message": "A scheme with this ID already exists."
        }), 409

    new_scheme = data.copy()
    new_scheme["id"] = scheme_id

    schemes.append(new_scheme)
    save_government_data()

    return jsonify({
        "status": "Success",
        "message": "Government scheme added successfully.",
        "data": new_scheme
    }), 201


# 3. UPDATE AN EXISTING GOVERNMENT SCHEME
@app.route("/api/admin/schemes/<scheme_id>", methods=["PUT"])
def admin_update_scheme(scheme_id):

    error = require_admin()
    if error:
        return error

    data = request.get_json()

    if not isinstance(data, dict):
        return jsonify({
            "status": "Error",
            "message": "Invalid scheme data."
        }), 400

    schemes = government_data["government_information"]

    for index, scheme in enumerate(schemes):

        if scheme["id"].lower() == scheme_id.lower():

            updated_scheme = scheme.copy()
            updated_scheme.update(data)

            updated_scheme["id"] = scheme["id"]

            required_fields = [
                "name", "category", "level",
                "description", "benefits", "eligibility",
                "required_documents", "application_process",
                "official_link"
            ]

            for field in required_fields:
                if field not in updated_scheme or updated_scheme[field] in ("", None):
                    return jsonify({
                        "status": "Error",
                        "message": f"{field} is required."
                    }), 400

            if not isinstance(updated_scheme["required_documents"], list):
                return jsonify({
                    "status": "Error",
                    "message": "Required documents must be a list."
                }), 400

            if not isinstance(updated_scheme["application_process"], list):
                return jsonify({
                    "status": "Error",
                    "message": "Application process must be a list."
                }), 400

            schemes[index] = updated_scheme
            save_government_data()

            return jsonify({
                "status": "Success",
                "message": "Scheme updated successfully.",
                "data": updated_scheme
            })

    return jsonify({
        "status": "Error",
        "message": "Scheme not found."
    }), 404


# 4. DELETE A GOVERNMENT SCHEME
@app.route("/api/admin/schemes/<scheme_id>", methods=["DELETE"])
def admin_delete_scheme(scheme_id):

    error = require_admin()
    if error:
        return error

    schemes = government_data["government_information"]

    for index, scheme in enumerate(schemes):

        if scheme["id"].lower() == scheme_id.lower():

            deleted_scheme = schemes.pop(index)
            save_government_data()

            return jsonify({
                "status": "Success",
                "message": "Scheme deleted successfully.",
                "deleted_scheme": deleted_scheme["name"]
            })

    return jsonify({
        "status": "Error",
        "message": "Scheme not found."
    }), 404

if __name__ == "__main__":
    app.run(debug=True, port=5001)