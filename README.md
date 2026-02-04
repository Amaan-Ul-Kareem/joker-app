# joker-app
A professional React joke-generator featuring interactive 'reveal' mechanics, CSS animations, and robust API error handling.
🎭 Joker App
A modern, interactive React application that fetches random jokes from the Official Joke API. This project focuses on a clean user experience and demonstrates professional React patterns like state management for loading and error handling.

✨ Key Features
Interactive Reveal: The punchline is hidden behind a "Tell Me!" button to keep the user engaged.

Loading Feedback: A dynamic status message informs the user while the API is fetching a new joke.

Robust Error Handling: Uses try...catch logic to display friendly error messages if the API fails or the network is disconnected.

Smooth Animations: Custom CSS @keyframes provide a gentle fade-in effect when the punchline is revealed.

State-Driven UI: The "New Joke" button automatically disables during data fetching to prevent duplicate API calls.

🛠️ Tech Stack
React 19: Functional components using useState and useEffect.

Vite: High-performance frontend build tool.

CSS3: Flexbox for layout and custom animations.

JavaScript (ES6+): Asynchronous fetch with async/await and try...catch...finally blocks.

📦 Installation & Setup
To run this project locally, follow these steps:
Clone the repository:
git clone https://github.com/YOUR_USERNAME/Joker-App.git

Navigate to the folder:
cd Joker-App

Install dependencies:
npm install

Run the development server:
npm run dev

🧠 Core Concepts Applied
Defensive Programming: Implemented a finally block to ensure setLoading(false) runs regardless of whether the API call succeeded or failed.

Conditional Rendering: Used logical && and ternary operators to switch between Loading, Error, and Joke views.

UX Best Practices: Implemented button disabling and immediate visual feedback to guide the user.
