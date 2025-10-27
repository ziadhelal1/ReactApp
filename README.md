🧭 Project: React Dashboard App
🚀 Overview

A complete React Dashboard built with Vite, Tailwind CSS, React Router, and React Query.
The app demonstrates modern React practices including routing, state management, API integration, and component-based architecture.

✨ Features
🔐 Login System

Simple login page with username and password validation

Protected routes (redirect to login if not authenticated)

Auth state managed via React Context

📊 Dashboard Overview

After login, users are redirected to the dashboard containing feature cards:

Users & Posts Manager: Fetch users and display their details, posts, and to-dos

Notes Manager: Create, delete, and categorize notes by priority

Analytics: Summarize user statistics (most posts, most completed to-dos, etc.)

Weather Widget: Get real-time weather data via the OpenWeather API

🧰 Technologies Used
Category	Tools / Libraries
Framework	React (Vite)
Styling	Tailwind CSS
Routing	React Router DOM
Data Fetching	React Query
State Management	React Context
API	JSONPlaceholder, OpenWeatherMap
⚙️ Installation & Setup

1️⃣ Clone the repository

git clone https://github.com/yourusername/your-repo-name.git
cd your-repo-name


2️⃣ Install dependencies

npm install


3️⃣ Add environment variables

Create a .env file in the root folder and add your OpenWeather API key:

VITE_OPENWEATHER_KEY=your_openweather_api_key_here


4️⃣ Run the app

npm run dev


5️⃣ Open in browser

http://localhost:5173

🧑‍💻 Default Credentials
Username	Password
Ziad	1234
📡 APIs Used

Users, Posts, Todos: https://jsonplaceholder.typicode.com

Weather Data: https://openweathermap.org/api

📂 Project Structure
src/
│
├── components/
│   ├── ProtectedRoute.jsx
│   ├── DashboardCard.jsx
│   └── ErrorBoundary.jsx
│
├── context/
│   ├── AuthContext.jsx
│   └── NotesContext.jsx
│
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── UserDetails.jsx
│   ├── Analytics.jsx
│   ├── Notes.jsx
│   └── Weather.jsx
│
├── api.js
├── App.jsx
├── main.jsx
└── index.css

📸 Screenshots

🔐 Login Page
<img width="836" height="660" alt="sig_in" src="https://github.com/user-attachments/assets/21fbff9a-9df9-455c-af83-31277de5d22e" />
📊 Dashboard
<img width="1893" height="893" alt="Screenshot 2025-10-27 211830" src="https://github.com/user-attachments/assets/24174dfa-54de-471b-9892-2d6aa8c2355b" />
🌤 Weather Page
<img width="1662" height="902" alt="Screenshot 2025-10-27 211909" src="https://github.com/user-attachments/assets/06032fa7-1ffe-4c58-8e3a-484d188ceb79" />
Other Screens
<img width="1590" height="577" alt="Screenshot 2025-10-27 212051" src="https://github.com/user-attachments/assets/8cfd76eb-6fdc-4a44-8ec4-89b4f58ffef7" />

<img width="1637" height="871" alt="Screenshot 2025-10-27 212119" src="https://github.com/user-attachments/assets/8d08eade-7737-46df-81b3-6a18e6a9142d" />







📄 License

This project is for educational purposes — feel free to modify or extend it.
