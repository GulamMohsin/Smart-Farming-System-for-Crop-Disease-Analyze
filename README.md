🌾 Smart Farming System – Crop Disease Analysis

📌 Project Overview

Problem  
Crop diseases cause up to 40% of global agricultural losses – billions of dollars in damage, food insecurity, and excessive pesticide use.

Solution
An AI‑powered web + mobile application that instantly detects crop diseases from a simple leaf/plant photo.  
It uses a state‑of‑the‑art CLIP model (OpenAI) for zero‑shot image classification, combined with a rich disease knowledge base. The system provides:

- ✅ Instant disease identification (name, severity, symptoms)  
- ✅ Confidence score  
- ✅ Precaution & treatment recommendations  
- ✅ Robust image validation (rejects human faces, non‑crop images)  

The shift is from *reactive* spraying to predictive, targeted management.

🧠 Key Features

|      Feature         |               Description                                                                       |
| 📸 Image Upload      | Farmer captures a photo using mobile or web camera.                                             |
| 🔍 AI Analysis       | CLIP model compares the image against disease descriptions.                                     |
| 🛡️ Smart Validation  | Detects human faces / invalid images and rejects them.                                          |
| 📊 Disease Database  | Built‑in knowledge for Early Blight, Late Blight, Powdery Mildew, Leaf Spot, Rust, and Healthy. |
| 💊 Actionable Advice | Step‑by‑step precautions, fungicide recommendations, cultural practices.                        |
| 🌐 REST API          | Easy integration with mobile apps, IoT devices, or farm management systems.                     |

🏗️ System Architecture
┌─────────────────┐ ┌─────────────────────────────────────┐
│ Mobile / Web │────▶│ Flask Backend (app.py) │
│ (HTML/CSS/JS) │ │ - Image upload & validation │
└─────────────────┘ │ - Face detection (OpenCV) │
│ - Crop image verification │
│ - CLIP model inference │
└──────────────┬──────────────────────┘
│
▼
┌─────────────────────────────────────┐
│ AI/ML Layer (transformers + torch) │
│ openai/clip-vit-base-patch32 │
└──────────────┬──────────────────────┘
│
▼
┌─────────────────────────────────────┐
│ Disease Knowledge Base (Python dict)│
│ Symptoms, severity, precautions │
└─────────────────────────────────────┘

Data Sources  
- Farmer’s mobile camera → image of leaf/stem/fruit.  
- (Optional) Environmental sensors for future outbreak prediction.

Technology Stack  
- Backend: Flask (Python), REST API  
- AI Model: CLIP (ViT-B/32) via HuggingFace `transformers`  
- Computer Vision: OpenCV (face detection, color analysis)  
- Frontend: HTML/CSS/JS + Bootstrap (responsive)  
- Deployment: Can be containerised (Docker) and deployed on any cloud

 📂 Repository Structure
.
├── app.py # Main Flask application
├── requirements.txt # Python dependencies
├── package-lock.json # (empty – for Node.js, kept for compatibility)
├── uploads/ # Temporary folder for uploaded images (auto‑created)
├── templates/ # HTML templates (index.html for the web UI)
└── README.md # This file

🚀 Installation & Setup

Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- (Optional) GPU for faster inference – CPU works as well (CLIP model is moderate)

Step 1: Clone the Repository
bash
git clone https://github.com/yourusername/smart-farming-disease-detection.git
cd smart-farming-disease-detection
Step 2: Install Dependencies
bash
pip install -r requirements.txt
Step 3: Run the Application
bash
python app.py
The server will start at http://0.0.0.0:5000 (or http://localhost:5000).

Note: The first run will download the CLIP model (openai/clip-vit-base-patch32) – approximately 600 MB.

📱 Usage
Web Interface
Open http://localhost:5000 in your browser.

Click “Choose File” and select a crop leaf image (JPG, PNG, WebP, etc.).

Click “Analyze”.

View the result:

Disease name & severity

Confidence percentage

Detailed symptoms

List of precautions / treatments

REST API (for mobile apps / external services)
Endpoint: POST /api/analyze
Content-Type: multipart/form-data
Parameter: file – the image file.

Example using curl:

bash
curl -X POST -F "file=@leaf.jpg" http://localhost:5000/api/analyze
Response (success):

json
{
  "success": true,
  "disease": "Early Blight",
  "disease_key": "early_blight",
  "confidence": 87.45,
  "severity": "High",
  "severity_color": "#FFA500",
  "symptoms": "Brown/black spots with concentric rings...",
  "precautions": ["Remove and destroy infected leaves...", "..."]
}
Response (invalid image – human face detected):

json
{
  "success": false,
  "error": "❌ Invalid Image - Human face detected!",
  "suggestion": "Please upload a crop/leaf image only."
}
🧪 Disease Knowledge Base (Sample)
Disease	Severity	Key Symptoms	Typical Precautions
Early Blight	High	Brown spots with concentric rings	Remove infected leaves, apply chlorothalonil, rotate crops
Late Blight	Critical	Water‑soaked spots, white mould	Copper fungicides, destroy infected plants, avoid overhead irrigation
Powdery Mildew	Medium	White powdery coating	Neem oil / sulfur spray, improve air circulation
Leaf Spot	Medium	Circular spots with yellow halos	Copper fungicides, mulch to prevent soil splash
Rust	High	Orange/brown pustules	Sulfur spray, destroy alternate hosts
Healthy	None	Uniform green colour	Regular monitoring, preventive sprays, balanced nutrition
More diseases can be easily added by extending the DISEASE_DATABASE dictionary in app.py.

👥 Team – GreenByte
Role	Name	Contribution
Team Leader	Gulam Mohsin	Recommendation system, deployment
Member	Arzoo Mehdi	Backend development, disease detection API integration
Member	Talimuddin	Frontend (UI) + backend support
Member	Sakshi Kumari	Research & presentation
Member	Adil Raza	Research & presentation
📈 Business & Societal Impact
Farmer: Increased yield & profit by preventing disease spread early.

Environment: Reduced pesticide overuse → targeted treatment only.

Society: Improved food quality, reduced chemical residues, enhanced food security.

🔮 Future Enhancements
🌦️ Weather integration – forecast outbreak risk (temperature, humidity).

🌍 Language support – local languages for the UI.

📊 Dashboard – historical disease patterns and crop health trends.

🌱 Recommendation engine – personalised fungicide brands & dosage.

📱 Offline mode – on‑device lightweight model (MobileNet, etc.).
