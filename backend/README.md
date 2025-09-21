# Live Polling System - Backend

An Express.js backend with Socket.IO for real-time polling functionality.

## Features

- **Real-time Communication** - Socket.IO for live updates
- **RESTful API** - Comprehensive endpoints for all features
- **In-memory Storage** - Fast data access (easily replaceable with database)
- **Role-based Access** - Teacher and student permissions
- **Error Handling** - Comprehensive error management
- **CORS Support** - Cross-origin resource sharing enabled

## Technology Stack

- **Express.js** - Web application framework
- **Socket.IO** - Real-time bidirectional event-based communication
- **CORS** - Cross-Origin Resource Sharing
- **UUID** - Unique identifier generation
- **dotenv** - Environment variable management

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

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
   npm run dev
   ```

4. **Start production server:**
   ```bash
   npm start
   ```

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
SESSION_SECRET=your-super-secret-session-key
```

## Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run test suite (to be implemented)

## API Endpoints

### Health Check
- `GET /api/health` - Server health status

### Polls
- `GET /api/polls` - Get all polls
- `GET /api/polls/current` - Get current active poll
- `GET /api/polls/:id` - Get specific poll
- `GET /api/polls/history` - Get poll history
- `GET /api/polls/:id/stats` - Get poll statistics

### Users
- `GET /api/users` - Get all connected users
- `GET /api/users/students` - Get all students
- `GET /api/users/teachers` - Get all teachers
- `POST /api/users/check` - Check username availability
- `GET /api/users/:id` - Get specific user
- `GET /api/users/stats/summary` - Get user statistics

### Chat
- `GET /api/chat/history` - Get chat message history
- `GET /api/chat/recent` - Get recent messages
- `GET /api/chat/stats` - Get chat statistics
- `DELETE /api/chat/clear` - Clear chat history (admin)

## Socket.IO Events

### Client to Server Events

**Connection**
- `joinAsTeacher` - Teacher joins session
- `joinAsStudent` - Student joins with name

**Polling**
- `createPoll` - Create new poll (teacher only)
- `submitAnswer` - Submit answer (student only)
- `endPoll` - End current poll (teacher only)
- `clearPoll` - Clear current poll (teacher only)

**User Management**
- `removeStudent` - Remove student from session (teacher only)

**Chat**
- `sendMessage` - Send chat message

### Server to Client Events

**Polling**
- `newPoll` - New poll created
- `pollResults` - Updated poll results
- `pollEnded` - Poll has ended
- `pollCleared` - Poll has been cleared
- `timeUpdate` - Timer countdown update
- `timeUp` - Time has expired

**Users**
- `studentsUpdate` - Updated students list
- `userCountUpdate` - Updated user count
- `studentRemoved` - Student was removed

**Chat**
- `newMessage` - New chat message
- `chatHistory` - Chat message history

**System**
- `error` - Error message

## Project Structure

```
src/
├── controllers/        # Request handlers
├── models/            # Data models (in-memory)
├── routes/            # Express routes
├── middleware/        # Custom middleware
├── socket/            # Socket.IO handlers
├── utils/             # Utility functions
│   └── database.js    # In-memory database
└── server.js          # Main server file
```

## Database

Currently uses an in-memory database for development and testing. For production:

1. **MongoDB Integration:**
   ```javascript
   // Install mongoose
   npm install mongoose

   // Replace database.js with MongoDB models
   ```

2. **PostgreSQL Integration:**
   ```javascript
   // Install pg and sequelize
   npm install pg sequelize

   // Replace database.js with Sequelize models
   ```

3. **Redis for Session Storage:**
   ```javascript
   // Install redis
   npm install redis

   // Use Redis for temporary data storage
   ```

## Security Considerations

For production deployment:

1. **Environment Variables**
   - Use strong, random SESSION_SECRET
   - Set NODE_ENV=production
   - Configure proper CORS origins

2. **Rate Limiting**
   ```javascript
   const rateLimit = require('express-rate-limit');

   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   });

   app.use(limiter);
   ```

3. **Input Validation**
   ```javascript
   const { body, validationResult } = require('express-validator');

   // Add validation middleware to routes
   ```

4. **Authentication** (if needed)
   ```javascript
   const jwt = require('jsonwebtoken');

   // Implement JWT authentication
   ```

## Deployment

### Heroku
1. Install Heroku CLI
2. Create Heroku app: `heroku create your-app-name`
3. Set environment variables: `heroku config:set PORT=5000`
4. Deploy: `git push heroku main`

### DigitalOcean
1. Create droplet with Node.js
2. Clone repository
3. Install dependencies: `npm install`
4. Set up PM2: `pm2 start server.js`
5. Configure nginx reverse proxy

### Railway
1. Connect GitHub repository
2. Configure build command: `npm install`
3. Configure start command: `npm start`
4. Set environment variables in dashboard

## Monitoring and Logging

### Production Logging
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Health Monitoring
```javascript
// Health check endpoint includes:
// - Server uptime
// - Memory usage
// - Active connections
// - Database status
```

## Testing

Run tests (to be implemented):
```bash
npm test
```

Example test structure:
```javascript
// tests/
├── unit/
│   ├── database.test.js
│   ├── routes.test.js
│   └── socket.test.js
├── integration/
│   └── api.test.js
└── e2e/
    └── polling.test.js
```

## Troubleshooting

### Common Issues

**1. Port Already in Use**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

**2. CORS Issues**
- Verify CLIENT_URL in .env matches frontend URL
- Check CORS configuration in server.js

**3. Socket.IO Connection Failed**
- Ensure Socket.IO client version matches server version
- Check firewall settings
- Verify WebSocket support

### Performance Optimization

- Implement connection pooling for database
- Use Redis for caching frequently accessed data
- Enable gzip compression
- Set up proper indexing for database queries

## Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests for new features
4. Ensure all tests pass
5. Submit a pull request

## License

This project is licensed under the MIT License.
