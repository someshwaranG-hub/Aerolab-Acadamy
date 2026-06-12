# AeroLab Academy

🚁 **Interactive Aeronautical Learning Portal**

AeroLab Academy is a comprehensive, interactive learning platform designed to teach aeronautics, drone technology, and aerospace concepts through modern web technologies.

## Features

- **Modern Aerospace Theme** - Beautiful, futuristic UI with aerospace aesthetics
- **Dark Mode** - Eye-friendly dark theme for extended learning sessions
- **Student Login System** - Secure authentication and user management
- **Progress Tracking** - Real-time progress monitoring across all lessons
- **Interactive 3D Drone Viewer** - Three.js-powered 3D visualization
- **Embedded Video Tutorials** - Integrated video learning materials
- **Notes Section** - Comprehensive notes for every lesson
- **Quiz System** - Interactive quizzes with instant feedback
- **Pixhawk Learning Center** - Dedicated autopilot system education
- **Drone Calibration Simulator** - Hands-on calibration practice
- **Aerodynamics Simulator** - Interactive physics simulations
- **Flight Mechanics Simulator** - Real-world flight dynamics
- **Fusion 360 CAD Learning Center** - CAD design education
- **UAV Project Repository** - Project management and collaboration
- **AI Tutor Chatbot** - 24/7 intelligent tutoring system
- **Download Center** - CAD files and learning resources
- **Certification System** - Course completion certificates
- **Responsive Mobile Design** - Full mobile compatibility

## Lesson Structure

Each lesson includes:
1. ✅ Video Tutorial
2. 📝 Illustrated Notes
3. ❓ Quiz
4. 📋 Assignment
5. 📥 Downloadable Resources
6. 📊 Progress Tracker

## Tech Stack

### Frontend
- **Framework**: React 18+
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js
- **Charts**: Chart.js
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **File Upload**: Multer
- **WebSockets**: Socket.io (for real-time AI tutor)

### DevTools
- **Frontend Build**: Vite
- **Package Manager**: npm/yarn
- **Version Control**: Git
- **API Testing**: Postman/Thunder Client

## Project Structure

```
Aerolab-Acadamy/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   ├── config/
│   ├── utils/
│   ├── server.js
│   └── package.json
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── SETUP_GUIDE.md
│   └── ARCHITECTURE.md
└── .gitignore
```

## Quick Start

### Prerequisites
- Node.js 16+
- MongoDB
- Git

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

See `.env.example` files in frontend and backend directories.

## API Documentation

Detailed API documentation available in `docs/API_DOCUMENTATION.md`

## License

MIT License - See LICENSE file for details

## Contributing

We welcome contributions! Please see CONTRIBUTING.md for guidelines.

---

**Made with ❤️ for aerospace learners worldwide**
