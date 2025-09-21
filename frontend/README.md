# Live Polling System - Frontend

A React-based frontend for the Live Polling System with real-time updates using Socket.IO.

## Features

- **Teacher Interface**
  - Create and manage polls
  - View live results with charts
  - Manage connected students
  - Access poll history
  - Real-time chat

- **Student Interface**
  - Join sessions with unique names
  - Answer polls with timer
  - View live results after answering
  - Participate in chat

- **Real-time Updates**
  - Live poll results
  - Timer countdown
  - Student connection status
  - Chat messages

## Technology Stack

- **React 18** - Modern React with hooks
- **Redux Toolkit** - State management
- **Socket.IO Client** - Real-time communication
- **CSS3** - Custom styling with animations
- **Create React App** - Build tooling

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Live Polling Backend running on port 5000

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env file with your settings
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_SERVER_URL=http://localhost:5000
REACT_APP_NAME=Live Polling System
REACT_APP_VERSION=1.0.0
```

## Available Scripts

- `npm start` - Start development server (http://localhost:3000)
- `npm run build` - Create production build
- `npm test` - Run test suite
- `npm run eject` - Eject from Create React App (⚠️ irreversible)

## Project Structure

```
src/
├── components/          # React components
│   ├── common/         # Shared components
│   ├── teacher/        # Teacher-specific components
│   ├── student/        # Student-specific components
│   └── chat/           # Chat components
├── redux/              # Redux store and slices
├── services/           # API and Socket services
├── styles/             # CSS files
├── utils/              # Utility functions
├── App.js              # Main App component
└── index.js            # React entry point
```

## Usage

### For Teachers
1. Navigate to `http://localhost:3000?role=teacher`
2. Create polls with questions and multiple choice answers
3. Monitor live results and student participation
4. Manage students and view poll history

### For Students
1. Navigate to `http://localhost:3000?role=student`
2. Enter your unique name to join
3. Answer polls within the time limit
4. View results after submitting answers

## Features in Detail

### Real-time Polling
- Live result updates as students answer
- Timer countdown with visual indicators
- Automatic poll ending when time expires or all students answer

### User Management
- Unique name validation
- Role-based interface switching
- Teacher can remove students from session

### Chat System
- Real-time messaging between all participants
- Message history preservation
- Visual indicators for new messages

### Responsive Design
- Mobile-friendly interface
- Adaptive layouts for different screen sizes
- Touch-friendly controls

## Deployment

### Netlify (Recommended)
1. Build the project: `npm run build`
2. Deploy the `build` folder to Netlify
3. Configure environment variables in Netlify dashboard

### Vercel
1. Connect your GitHub repository to Vercel
2. Configure build command: `npm run build`
3. Set environment variables in Vercel dashboard

### Manual Deployment
1. Build the project: `npm run build`
2. Serve the `build` folder with any static file server
3. Ensure environment variables are properly set

## Troubleshooting

### Common Issues

**1. Connection Issues**
- Verify backend server is running on port 5000
- Check REACT_APP_SERVER_URL in .env file
- Ensure CORS is configured correctly on backend

**2. Build Issues**
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear npm cache: `npm cache clean --force`
- Update dependencies: `npm update`

**3. Socket Connection Failed**
- Check if backend Socket.IO server is accessible
- Verify firewall settings
- Test connection with browser developer tools

### Performance Optimization

- Use React.memo for components that don't need frequent re-renders
- Implement proper dependency arrays in useEffect hooks
- Consider lazy loading for non-critical components

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
