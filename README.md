# AI-Based Information Assistance System for Local Citizens

## 1. Project Overview

The AI-Based Information Assistance System for Local Citizens is a web-based application designed to help citizens easily access information about government schemes, scholarships, medical assistance, and agricultural benefits.

The system initially focuses on Yadgir district, Karnataka, and aims to make essential public information accessible through a simple interface and multilingual AI chatbot.

## 2. Project Objectives

- Provide reliable information about government schemes and services.
- Help students find suitable scholarship opportunities.
- Provide information about medical assistance programmes.
- Support farmers in finding agricultural schemes and benefits.
- Offer information in English, Kannada, Telugu, and Hindi.
- Make public information easier to access through search and chatbot assistance.

## 3. Key Features

- **Multilingual Support:** English, Kannada, Telugu, and Hindi.
- **AI Chatbot:** Answers questions related to scholarships, government schemes, medical assistance, and agriculture.
- **Search Functionality:** Allows citizens to search for relevant information.
- **Scholarship Information:** Includes SSP, NSP, Jindal Foundation, and Post-Matric scholarship information.
- **Government Schemes:** Provides information about schemes such as PM-KISAN, Anna Bhagya, and Seva Sindhu.
- **Medical Assistance:** Includes Ayushman Bharat – Arogya Karnataka information.
- **Agricultural Assistance:** Provides information about farmer-related schemes and benefits.
- **User Authentication:** Registration, login, profile viewing, and logout.
- **Admin Dashboard:** Allows administrators to view users, schemes, and application information.

## 4. Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Python
- Flask
- Flask-CORS

### Database
- SQLite

### Development Tools
- Visual Studio Code
- Live Server
- Python Virtual Environment
- Git and GitHub

## 5. Project Structure

```text
AI Information Assistance System/
│
├── index.html
├── script.js
├── style.css
├── README.md
│
└── backend/
    ├── app.py
    ├── auth.py
    ├── database.py
    ├── scholarships.json
    ├── government_schemes.json
    ├── medical_assistance.json
    ├── agriculture.json
    ├── translations.json
    └── citizen_assistant.db
```

## 6. Installation and Execution

### Requirements
- Python installed
- Visual Studio Code
- Live Server extension

### Step 1: Open the Project
Open the project folder in Visual Studio Code.

### Step 2: Start the Backend

Open the terminal and navigate to the backend folder.

Activate the Python virtual environment and install the required dependencies if they are not already installed.

Run:

```bash
python3 app.py
```

The Flask backend runs at:

`http://127.0.0.1:5001`

### Step 3: Start the Frontend

Open `index.html` using the VS Code Live Server extension.

The frontend runs at:

`http://127.0.0.1:5500`

## 7. Target Users

- Students looking for scholarships.
- Farmers seeking agricultural benefits.
- Citizens looking for government schemes.
- Individuals seeking information about medical assistance.
- Local residents who need information in their preferred language.

## 8. Initial Pilot Location

**District:** Yadgir
**State:** Karnataka
**Country:** India

The system is initially developed with a focus on citizens of Yadgir district, with the possibility of extending its coverage to other districts and states.

## 9. Future Enhancements

- Integration with additional government information sources.
- Expansion to more districts and states.
- Improved AI-based question answering.
- Additional regional language support.
- Deployment on a public hosting platform.
- Further improvements to accessibility and user experience.

## 10. Conclusion

The AI-Based Information Assistance System aims to bridge the information gap between citizens and public welfare services. By combining a multilingual interface, search functionality, chatbot assistance, and structured information, the system provides a convenient way for local citizens to discover relevant public services and benefits.