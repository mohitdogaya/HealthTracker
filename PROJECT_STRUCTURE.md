# Health Symptom Tracker - Project Structure

## 📁 Complete Project Structure

```
health-symptom-tracker/
├── README.md                    # Comprehensive project documentation
├── PROJECT_STRUCTURE.md         # This file - project structure overview
├── start.sh                     # Linux/Mac quick start script
├── start.bat                    # Windows quick start script
│
├── backend/                     # Backend API (Node.js + Express)
│   ├── package.json            # Backend dependencies
│   ├── env.example             # Environment variables template
│   ├── app.js                  # Main Express application
│   │
│   ├── config/
│   │   └── db.js               # MongoDB connection configuration
│   │
│   ├── models/                 # Database models (Mongoose schemas)
│   │   ├── User.js             # User model with authentication
│   │   └── HealthCare.js       # Health symptom model
│   │
│   ├── controllers/            # Request handlers
│   │   ├── authController.js   # Authentication logic
│   │   └── symptomController.js # Symptom management logic
│   │
│   ├── services/               # Business logic layer
│   │   ├── userService.js      # User business logic
│   │   └── symptomService.js   # Symptom logic + AI suggestions
│   │
│   ├── routes/                 # API route definitions
│   │   ├── authRoutes.js       # Authentication routes
│   │   └── symptomRoutes.js    # Symptom management routes
│   │
│   └── middleware/
│       └── auth.js             # JWT authentication middleware
│
└── frontend/                   # Frontend (React + Vite + Tailwind)
    ├── package.json            # Frontend dependencies
    ├── vite.config.js          # Vite configuration
    ├── tailwind.config.js      # Tailwind CSS configuration
    ├── postcss.config.js       # PostCSS configuration
    ├── env.example             # Frontend environment template
    ├── index.html              # HTML entry point
    │
    └── src/
        ├── main.jsx            # React entry point
        ├── App.jsx             # Main app component with routing
        ├── index.css           # Global styles with Tailwind
        │
        ├── pages/              # Page components
        │   ├── Home.jsx        # Landing page
        │   ├── Login.jsx       # User login page
        │   ├── Register.jsx    # User registration page
        │   └── Dashboard.jsx   # Main dashboard page
        │
        ├── components/         # Reusable UI components
        │   ├── Navbar.jsx      # Navigation component
        │   ├── SymptomForm.jsx # Symptom logging form
        │   ├── SymptomList.jsx # Symptoms display list
        │   └── SuggestionBox.jsx # Health suggestions display
        │
        ├── context/            # React context for state management
        │   └── AuthContext.jsx # Authentication state management
        │
        └── api/                # API integration layer
            ├── axiosInstance.js # Axios configuration
            ├── auth.js         # Authentication API calls
            └── symptoms.js     # Symptom management API calls
```

## 🏗️ Architecture Layers

### Backend Architecture (Layered)
1. **Routes Layer** (`/routes/`) - API endpoint definitions
2. **Controllers Layer** (`/controllers/`) - Request/response handling
3. **Services Layer** (`/services/`) - Business logic and data processing
4. **Models Layer** (`/models/`) - Database schemas and data access
5. **Config Layer** (`/config/`) - Application configuration

### Frontend Architecture (Component-based)
1. **Pages** (`/pages/`) - Main application screens
2. **Components** (`/components/`) - Reusable UI components
3. **Context** (`/context/`) - Global state management
4. **API** (`/api/`) - Backend communication layer

## 🔄 Data Flow

### User Registration/Login Flow
1. User submits form → Frontend validation
2. API call → Backend controller
3. Service layer → Password hashing + user creation
4. Model layer → Database storage
5. JWT token generation → Response to frontend
6. Token storage → Authentication context

### Symptom Logging Flow
1. User fills symptom form → Frontend validation
2. API call with JWT → Backend authentication middleware
3. Controller → Service layer (symptom processing + AI suggestions)
4. Model layer → Database storage
5. Response with suggestion → Frontend display

## 🧠 AI Suggestion System

The suggestion system is implemented in `backend/services/symptomService.js`:

- **Rule-based approach** for reliability and transparency
- **Symptom combination matching** for accurate recommendations
- **Severity-based suggestions** for appropriate care levels
- **Extensible design** for easy rule addition

### Example Rules:
- Fever + Cough → Temperature monitoring advice
- Chest Pain → Immediate medical attention
- Headache + Nausea → Rest and hydration advice

## 🔒 Security Implementation

### Backend Security
- **Password Hashing**: bcrypt with 12 salt rounds
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured for specific origins
- **Error Handling**: Secure error responses

### Frontend Security
- **Token Management**: Secure localStorage handling
- **Input Sanitization**: Client-side validation
- **Route Protection**: Authentication-based routing
- **API Security**: Automatic token attachment

## 📱 Responsive Design

### Mobile-First Approach
- **Tailwind CSS**: Utility-first styling
- **Flexible Grid**: Responsive layout system
- **Touch-Friendly**: Mobile-optimized interactions
- **Progressive Enhancement**: Works on all devices

## 🚀 Performance Optimizations

### Backend
- **Database Indexing**: Optimized queries
- **Connection Pooling**: Efficient database connections
- **Error Handling**: Graceful failure management
- **Request Validation**: Early input validation

### Frontend
- **Code Splitting**: Lazy loading of components
- **State Management**: Efficient context usage
- **API Caching**: Smart data fetching
- **Bundle Optimization**: Vite build optimization

## 🧪 Testing Strategy

### Backend Testing
- Unit tests for services
- Integration tests for API endpoints
- Database testing with test data

### Frontend Testing
- Component testing with React Testing Library
- User interaction testing
- API integration testing

## 📦 Deployment Considerations

### Backend Deployment
- Environment variable configuration
- Database connection management
- Process management (PM2)
- Health check endpoints

### Frontend Deployment
- Build optimization
- Static asset serving
- CDN configuration
- Environment-specific builds

## 🔧 Development Workflow

### Local Development
1. Clone repository
2. Install dependencies (`npm install` in both folders)
3. Configure environment variables
4. Start backend server (`npm run dev`)
5. Start frontend server (`npm run dev`)
6. Access application at `http://localhost:3000`

### Production Deployment
1. Build frontend (`npm run build`)
2. Configure production environment
3. Deploy backend to cloud service
4. Deploy frontend to static hosting
5. Configure domain and SSL

## 📊 Monitoring and Analytics

### Backend Monitoring
- Request logging
- Error tracking
- Performance metrics
- Database monitoring

### Frontend Analytics
- User interaction tracking
- Performance monitoring
- Error boundary implementation
- Usage analytics

This structure provides a solid foundation for a scalable, maintainable health tracking application with clear separation of concerns and modern development practices.
