# RAG Chatbot Frontend

A React-based frontend for the RAG-powered news chatbot application.

## Tech Stack

- **Framework**: React 18
- **Styling**: SCSS
- **HTTP Client**: Axios
- **Package Manager**: npm

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ChatScreen.jsx    # Main chat interface
│   │   └── Message.jsx       # Individual message component
│   ├── services/
│   │   └── chatService.js    # API communication
│   ├── styles/
│   │   ├── index.scss        # Global styles
│   │   ├── App.scss          # App component styles
│   │   ├── ChatScreen.scss   # Chat screen styles
│   │   └── Message.scss      # Message styles
│   ├── App.jsx               # Root component
│   └── index.js              # React entry point
├── package.json
└── README.md
```

## Features

1. **Session Management**
   - Auto-creates new session on first visit
   - Stores session ID in localStorage
   - "New Session" button to start fresh conversation

2. **Real-time Chat Interface**
   - Message history display
   - User and assistant message differentiation
   - Typing indicator during API calls
   - Smooth auto-scroll to latest messages

3. **Source Attribution**
   - Displays retrieved documents with relevance scores
   - Shows article title and source for each result
   - Relevance score percentage (0-100%)

4. **Responsive Design**
   - Mobile-friendly layout
   - Optimized for tablets and desktops
   - Touch-friendly buttons and inputs

5. **Error Handling**
   - Graceful error messages
   - Retry mechanisms
   - User-friendly notifications

## Setup Instructions

### Prerequisites

- Node.js (v14+)
- npm
- Backend API running on `http://localhost:5000`

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional, for custom API URL):
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

### Running the Application

```bash
# Development mode with hot reload
npm start

# Build for production
npm run build

# Run tests
npm test
```

The frontend will open at `http://localhost:3000`

## How It Works

### User Flow

```
1. User visits the app
2. App creates a new session (or loads saved sessionId)
3. Backend initializes vector store with news articles
4. User types a query and presses Send
5. Frontend sends message to backend API
6. Backend:
   - Retrieves similar documents from vector store
   - Generates answer using Gemini API
   - Stores message in Redis session
7. Frontend displays response with source citations
8. User can continue asking questions or reset session
```

### Component Hierarchy

```
App
├── ChatScreen
│   ├── Message (multiple instances)
│   └── Input Form
```

### State Management

- **sessionId**: Stored in localStorage and React state
- **messages**: Array of chat messages (user + assistant)
- **loading**: Boolean for API call status
- **error**: String for error messages
- **initialized**: Boolean for vector store initialization status

### API Integration

All API calls go through `chatService.js`:

- `createSession()` - Create new session
- `sendMessage(query, sessionId)` - Send message
- `getHistory(sessionId)` - Fetch chat history
- `clearSession(sessionId)` - Reset conversation
- `getHealth()` - Check backend status
- `initializeVectorStore()` - Initialize with articles

## Styling Architecture

Using SCSS with:

- **CSS Variables**: For consistent theming
- **BEM Methodology**: For component-based styling
- **Flexbox/Grid**: For responsive layouts
- **Animations**: For smooth interactions

### Color Scheme

```scss
Primary: #2563eb (Blue)
Secondary: #10b981 (Green)
Danger: #ef4444 (Red)
Background: #f9fafb (Light Gray)
Text: #1f2937 (Dark Gray)
```

## Key Features Explained

### Session Management

```javascript
// Create new session on startup
const data = await chatService.createSession();
setSessionId(data.sessionId);
localStorage.setItem('chatSessionId', data.sessionId);
```

### Message Sending

```javascript
// Send message and update chat
const response = await chatService.sendMessage(userMessage, sessionId);
// Response includes: answer, sources[], success
```

### Auto-scroll

```javascript
// Auto-scroll to latest message
useEffect(() => {
  messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
}, [messages]);
```

### Error Handling

```javascript
// Try-catch with user-friendly messages
try {
  const response = await chatService.sendMessage(userMessage, sessionId);
} catch (err) {
  setError('Failed to send message. Please try again.');
}
```

## Environment Variables

```env
REACT_APP_API_URL=http://localhost:5000/api
# Default: http://localhost:5000/api
```

## Responsive Design Breakpoints

- **Desktop**: Full width layout
- **Tablet (max-width: 768px)**: Adjusted padding and button sizes
- **Mobile**: Stacked layout, full-width inputs

## Performance Optimizations

1. **Message Memoization**: Messages array prevents unnecessary re-renders
2. **Form Submission**: Prevents default with `e.preventDefault()`
3. **Lazy Loading**: Services load only when needed
4. **CSS Variables**: Reduced file size with shared values

## Future Improvements

1. **Real-time Updates**: WebSocket integration for streaming responses
2. **Search History**: Persist and retrieve past queries
3. **Dark Mode**: Theme toggle functionality
4. **Markdown Support**: Render formatted responses
5. **Voice Input**: Speech-to-text for accessibility
6. **File Upload**: Accept documents for querying
7. **Export Chat**: Download conversation history
8. **Analytics**: Track user interactions

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus management for better UX

## Troubleshooting

### Backend Connection Issues

```javascript
// Check if backend is running
curl http://localhost:5000/api/health
```

### CORS Errors

Ensure backend is configured with CORS:
```javascript
app.use(cors());
```

### Session Not Persisting

Check browser localStorage:
```javascript
localStorage.getItem('chatSessionId')
```

## Dependencies

- `react`: UI framework
- `react-dom`: React rendering
- `axios`: HTTP client
- `react-scripts`: Create React App build tools

## License

MIT
