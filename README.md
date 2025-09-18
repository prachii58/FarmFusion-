🌱 FarmFusion – Farmer Query Support System
📌 Project Overview

FarmFusion is an AI-powered support system for farmers. It helps farmers get quick answers about crops, soil, irrigation, and fertilizers in multiple languages. The system has an interactive frontend and a simple Python Flask backend to process queries.

✨ Features

🌾 Crop Selection (Wheat, Rice, Maize, Cotton)

💬 Ask Queries about farming practices

🎙 Voice Input Support (Speech-to-Text)

🌙 Dark / Light Mode Toggle

🗂 Chat History stored during the session

🌍 Multi-language Support (English, Hindi, Marathi, Tamil, Telugu)

🔗 Flask Backend for query handling

🛠️ Tech Stack

Frontend

HTML5

CSS3 (Glassmorphism UI)

JavaScript

Backend

Python 3

Flask

Flask-CORS



⚙️ Installation & Setup


1 : Setup Backend (Flask)
cd Backend
python -m venv .venv
.venv\Scripts\activate   # (Windows PowerShell)
pip install -r requirements.txt
python server.py


Your backend will now run at http://127.0.0.1:5000/
 🎉

2: Run Frontend

Open index.html in your browser (double click or use Live Server in VS Code).

📌 Example Queries

Select Wheat → Ask: best season

✅ Answer: Wheat grows best in winter (Rabi season) with cool temperatures.

Select Rice → Ask: fertilizer

✅ Answer: Apply Urea, DAP, and Potash. Zinc sulfate is also beneficial.

Select Cotton → Ask: water

✅ Answer: Cotton needs watering every 15–20 days. Avoid waterlogging.

🚀 Future Enhancements

☀ Real-time weather integration

🐛 Pest & disease detection (image upload + AI model)

🌱 Smart fertilizer recommendation system

📜 Save past advice in database

👥 Community forum for farmers
