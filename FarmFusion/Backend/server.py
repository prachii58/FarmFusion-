from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Simple Q&A database
faq = {
    "how to improve wheat yield": "✅ To improve wheat yield, use high-quality seeds, timely irrigation, and apply nitrogen-based fertilizers.",
    "how to control pests in rice": "🐛 For rice pest control, practice crop rotation, use biopesticides like neem oil, and monitor fields regularly.",
    "best fertilizer for maize": "🌽 Maize grows best with nitrogen-rich fertilizers (urea or ammonium nitrate) applied in split doses."
}

@app.route("/")
def home():
    return {"message": "Farmer Support Backend Running ✅"}

@app.route("/ask", methods=["POST"])
def ask():
    data = request.json
    query = data.get("query", "").lower()
    crop = data.get("crop", "None")
    lang = data.get("language", "en")

    # Check if query matches FAQ
    reply = None
    for q, ans in faq.items():
        if q in query:
            reply = ans
            break

    if not reply:
        reply = f"Sorry, I don’t have a direct answer for '{query}'. But for {crop}, ensure proper irrigation and soil management."

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)
