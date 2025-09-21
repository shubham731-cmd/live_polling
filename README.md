# Live Polling System

A real-time polling system built with React and Express.js featuring Socket.io for live updates.

## Features

### Teacher Features
- Create new polls with multiple choice questions
- View live polling results in real-time
- Control when to ask new questions (only if no active question or all students answered)
- Remove students from the session
- View past poll results
- Set configurable time limits for polls
- Chat with students

### Student Features
- Enter unique name on first visit
- Submit answers to active questions
- View live results after answering
- 60-second timer for each question
- Chat with teacher and other students

### Technical Features
- Real-time updates using Socket.io
- Redux state management
- Responsive design
- Timer functionality
- Role-based access control

## Technology Stack

### Frontend
- React 18
- Redux Toolkit
- Socket.io Client
- CSS3 with modern styling

### Backend
- Express.js
- Socket.io
- In-memory data storage
- CORS enabled

## Quick Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Setup

1. **Clone/Download the project**
2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   npm start
   ```
   Backend runs on http://localhost:5000

3. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   npm start
   ```
   Frontend runs on http://localhost:3000

4. **Access the Application:**
   - Teacher Interface: http://localhost:3000?role=teacher
   - Student Interface: http://localhost:3000?role=student

## Project Structure

```
live-polling-system/
├── frontend/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── redux/           # Redux store and slices
│   │   ├── services/        # API and Socket services
│   │   ├── styles/          # CSS styles
│   │   └── utils/           # Utility functions
│   └── package.json
├── backend/                  # Express backend
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # Data models
│   │   ├── routes/          # Express routes
│   │   ├── socket/          # Socket.io handlers
│   │   └── utils/           # Backend utilities
│   └── server.js
└── README.md
```

## Usage Instructions

### For Teachers:
1. Navigate to http://localhost:3000?role=teacher
2. Create a new poll with question and answer options
3. Students will see the question and can submit answers
4. View live results as students respond
5. Ask new questions when ready (after all students answer or time expires)

### For Students:
1. Navigate to http://localhost:3000?role=student
2. Enter your unique name
3. Wait for teacher to ask a question
4. Submit your answer within the time limit
5. View results after answering or when time expires

## Features Implementation

- ✅ Real-time polling with Socket.io
- ✅ Teacher poll creation and management
- ✅ Student answer submission
- ✅ Live results display
- ✅ 60-second timer with configurable limits
- ✅ Student management (remove students)
- ✅ Past polls history
- ✅ Chat system between teacher and students
- ✅ Responsive UI design
- ✅ Role-based interface switching

## Deployment

The application is ready for deployment on platforms like:
- Frontend: Netlify, Vercel, GitHub Pages
- Backend: Heroku, Railway, DigitalOcean

## Environment Variables

### Frontend (.env)
```
REACT_APP_SERVER_URL=http://localhost:5000
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
```

## Support

For setup issues or questions, refer to the detailed setup instructions in each package's README file.
