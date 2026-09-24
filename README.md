**# Magnus AI

> A modern AI chatbot web application powered by Google Gemini 2.5 Flash, built with a lightweight vanilla frontend and an Express.js backend.

Magnus AI is a full-stack AI chatbot designed to provide fast, concise, and developer-friendly responses through a clean and responsive interface.

The project combines a custom frontend experience with a Node.js/Express API layer that communicates with Google's Gemini API. It also includes conversation context, Markdown rendering, syntax highlighting, prompt suggestions, client-side personalization, and a built-in user feedback system.

---

## ✨ Features

* 🤖 **AI-powered conversations** using Google Gemini 2.5 Flash
* 💬 **Context-aware chat** with the latest 10 conversation messages
* 🧠 **Custom AI system instructions** for consistent response style and behavior
* 📝 **Markdown response rendering**
* 💻 **Syntax highlighting** for code snippets using Prism.js
* 📋 **Copy response button** for generated answers
* ⚡ **Animated response typing effect**
* 📱 **Responsive UI** for desktop, tablet, and mobile screens
* 🎯 **Predefined prompt suggestions** for common developer and AI questions
* 👤 **Optional username personalization** using browser localStorage
* 💾 **Client-side state management** using localStorage
* 🔄 **Multiple Gemini API key fallback**
* 🎨 **Custom animations and interactions** using GSAP and ScrollTrigger
* 🖱️ **Interactive prompt carousel** using Swiper.js
* ⭐ **User feedback and rating form**
* 🌐 **Express REST API** for AI communication
* 🔐 **Environment-based API key configuration**

---

## 🏗️ Architecture

Magnus AI follows a simple client-server architecture:

```text
┌──────────────────────────┐
│       Frontend           │
│                          │
│ HTML + CSS + JavaScript  │
│ Swiper + GSAP + Prism    │
│ Marked.js                │
└────────────┬─────────────┘
             │
             │ POST /chat
             ▼
┌──────────────────────────┐
│        Backend           │
│                          │
│ Node.js + Express        │
│ CORS + dotenv            │
└────────────┬─────────────┘
             │
             │ Gemini API
             ▼
┌──────────────────────────┐
│    Google Gemini API     │
│    Gemini 2.5 Flash      │
└──────────────────────────┘
```

The frontend handles the user experience and chat rendering, while the backend keeps Gemini API credentials on the server side and processes chat requests.

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* Vanilla JavaScript
* GSAP
* ScrollTrigger
* Swiper.js
* Marked.js
* Prism.js
* LocalStorage API
* Fetch API

### Backend

* Node.js
* Express.js
* Google Generative AI SDK
* dotenv
* CORS
* Nodemon

### AI

* Google Gemini 2.5 Flash

### Feedback

* Google Apps Script Web App

---

## 📂 Project Structure

```text
AI-Chatbot/
│
├── Backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── index.html
│   ├── chat.html
│   ├── script.js
│   ├── style.css
│   └── fonts/
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/DevMudasir/AI-Chatbot.git
cd AI-Chatbot
```

---

## ⚙️ Backend Setup

Navigate to the backend directory:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `Backend` directory:

```env
PORT=3000

GEMINI_AI_1=your_first_gemini_api_key
GEMINI_AI_2=your_second_gemini_api_key
GEMINI_AI_3=your_third_gemini_api_key
```

The application can work with a single key as well:

```env
GEMINI_AI_1=your_gemini_api_key
```

The backend checks the configured keys sequentially and attempts the next available key when the current key fails.

Start the backend in development mode:

```bash
npm run dev
```

The server will run on:

```text
http://localhost:3000
```

---

## 🌐 Frontend Setup

The frontend is a static application, so no frontend build process is required.

You can run it using:

* VS Code Live Server
* Any static web server
* A local hosting environment

For example, with VS Code:

```text
Right Click → Open with Live Server
```

Then open:

```text
Frontend/index.html
```

### Connecting to Your Local Backend

The frontend currently sends chat requests to the deployed backend endpoint.

For local development, update the API URL in:

```text
Frontend/script.js
```

Change:

```javascript
https://ai-chatbot-production-cb87.up.railway.app/chat
```

to:

```javascript
http://localhost:3000/chat
```

---

## 🔌 API

### POST `/chat`

Sends a conversation to the backend and returns an AI-generated response.

#### Request

```json
{
  "messages": [
    {
      "role": "user",
      "content": "Explain REST APIs"
    },
    {
      "role": "assistant",
      "content": "A REST API is..."
    },
    {
      "role": "user",
      "content": "Give me an example"
    }
  ]
}
```

#### Response

```json
{
  "response": "Here is a simple example..."
}
```

### Request Flow

```text
User Input
    ↓
Frontend chat state
    ↓
Last 10 messages
    ↓
POST /chat
    ↓
Express server
    ↓
Gemini 2.5 Flash
    ↓
AI response
    ↓
Markdown parsing
    ↓
Syntax highlighting
    ↓
Rendered response
```

---

## 🧠 Conversation Context

Magnus AI keeps a lightweight conversation history in the browser during the current session.

The frontend stores the latest messages and sends the conversation context to the backend.

To avoid unnecessarily large requests, the application limits the conversation context to:

```text
10 messages
```

This provides short-term conversational context without implementing a database or persistent server-side chat history.

---

## 🎨 UI & User Experience

Magnus AI focuses heavily on the chat experience.

The interface includes:

* Dark modern visual design
* Responsive layouts
* Animated sections
* Prompt suggestion cards
* Auto-resizing chat input
* Enter-to-send interaction
* Loading animation
* Streaming-style typing effect
* Markdown formatted responses
* Code syntax highlighting
* Copy-to-clipboard functionality
* Personalized welcome message
* Mobile-specific UI adjustments

GSAP and ScrollTrigger are used for scroll-based animations, while Swiper powers the interactive prompt section.

---

## 💡 Suggested Prompts

The landing page includes predefined prompts covering areas such as:

* Full-stack web development roadmaps
* Backend concepts
* Emerging technology
* AI and web development project ideas
* Clean and optimized code

Users can select a prompt and open the chat interface with the selected prompt automatically loaded.

---

## 👤 Personalization

Magnus AI optionally asks users for their name.

The first name is stored in browser local storage and used to personalize the welcome message.

Example:

```text
Good to see you Mudasir
```

This does not require user authentication or a database.

---

## ⭐ Feedback System

The application includes a feedback form that collects:

* Full name
* Overall experience rating
* UI/design rating
* Performance rating
* Website lag feedback
* Optional written review

Feedback is submitted to a configured Google Apps Script web endpoint.

---

## 🔐 Environment Variables

API credentials are intentionally loaded through environment variables rather than being hard-coded into the backend source code.

Required variables:

```env
GEMINI_AI_1=
GEMINI_AI_2=
GEMINI_AI_3=
```

Optional:

```env
PORT=3000
```

### Security Notes

Never commit your `.env` file or expose Gemini API keys in the frontend.

A typical `.gitignore` should include:

```gitignore
.env
node_modules/
```

For production deployments, API credentials should remain server-side and should be managed through the hosting provider's environment-variable system.

---

## 📌 Current Scope

Magnus AI is intentionally lightweight.

It currently does **not** include:

* User authentication
* Database-backed accounts
* Persistent conversation history
* Multiple saved chat sessions
* File/document uploads
* Voice interaction
* Admin dashboard

These can be added as future improvements.

---

## 🔮 Future Improvements

Possible next steps for the project include:

* [ ] User authentication
* [ ] MongoDB-based conversation history
* [ ] Multiple chat sessions
* [ ] Rename/delete conversations
* [ ] File and document uploads
* [ ] Image understanding
* [ ] Voice input and output
* [ ] Better error handling and retry states
* [ ] Rate limiting
* [ ] Request validation
* [ ] Centralized API configuration
* [ ] Production logging and monitoring
* [ ] Automated tests
* [ ] CI/CD pipeline
* [ ] Improved accessibility

---

## 🧪 Development Notes

The project intentionally uses a lightweight frontend instead of a frontend framework.

This keeps the application simple and makes it easy to understand the core mechanics of:

```text
DOM manipulation
        +
Fetch API
        +
REST API
        +
Express.js
        +
LLM API integration
```

It is therefore useful as a practical example of connecting a browser-based application to a server-side AI API.

---

## 📄 License

This project currently does not include a dedicated open-source license file.

If you plan to make the repository open source, consider adding a license such as MIT and update this section accordingly.

---

## 👨‍💻 Author

**Muhammad Mudasir**

Computer Science Student & Web Developer

GitHub: [@DevMudasir](https://github.com/DevMudasir)

---

## ⭐ Support

If you find Magnus AI useful or interesting, consider giving the repository a ⭐ on GitHub.

---

> Built with HTML, CSS, JavaScript, Node.js, Express.js, and Google Gemini.
**
