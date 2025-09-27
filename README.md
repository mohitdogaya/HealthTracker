# Health Symptom Tracker App

A comprehensive full-stack health symptom tracking application built with Node.js, Express, MongoDB, React, and Tailwind CSS. Users can register, log their symptoms, and receive AI-powered health recommendations based on simple rules.

## 🎯 Features

- **User Authentication**: Secure JWT-based authentication with bcrypt password hashing
- **Symptom Logging**: Track multiple symptoms with severity levels, notes, and timestamps
- **Smart Suggestions**: AI-powered health recommendations based on symptom combinations
- **Dashboard**: Comprehensive overview of health data with statistics
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS
- **Real-time Updates**: Instant feedback and notifications

## 🏗️ Architecture

### Backend (ES6 Modules, Layered Architecture)
```
backend/
├── app.js                 # Main Express application
├── config/
│   └── db.js             # MongoDB connection configuration
├── models/
│   ├── User.js           # User schema and methods
│   └── HealthCare.js     # Health symptom schema
├── controllers/
│   ├── authController.js # Authentication logic
│   └── symptomController.js # Symptom management logic
├── services/
│   ├── userService.js    # User business logic
│   └── symptomService.js # Symptom business logic + AI suggestions
├── routes/
│   ├── authRoutes.js     # Authentication routes
│   └── symptomRoutes.js  # Symptom management routes
├── middleware/
│   └── auth.js           # JWT authentication middleware
└── package.json          # Backend dependencies
```

### Frontend (React + Vite + Tailwind)
```
frontend/
├── src/
│   ├── pages/
│   │   ├── Home.jsx      # Landing page
│   │   ├── Login.jsx     # User login
│   │   ├── Register.jsx  # User registration
│   │   └── Dashboard.jsx # Main dashboard
│   ├── components/
│   │   ├── Navbar.jsx    # Navigation component
│   │   ├── SymptomForm.jsx # Symptom logging form
│   │   ├── SymptomList.jsx # Symptoms display
│   │   └── SuggestionBox.jsx # Health suggestions
│   ├── context/
│   │   └── AuthContext.jsx # Authentication state management
│   ├── api/
│   │   ├── axiosInstance.js # Axios configuration
│   │   ├── auth.js       # Authentication API calls
│   │   └── symptoms.js   # Symptom API calls
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles
├── package.json          # Frontend dependencies
└── vite.config.js        # Vite configuration
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd health-symptom-tracker
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Environment Configuration
1. Copy the environment example file:
```bash
cp env.example .env
```

2. Update `.env` with your configuration:
```env
# MongoDB Connection String
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/HealthCareDB?retryWrites=true&w=majority

# JWT Secret Key (generate a strong secret)
JWT_SECRET=your_super_secret_jwt_key_here

# Server Port
PORT=5000
```

#### Start Backend Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The backend will be available at `http://localhost:5000`

### 3. Frontend Setup

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Start Development Server
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🔧 Configuration

### MongoDB Setup
1. Create a MongoDB Atlas account at [mongodb.com](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Create a database named `HealthCareDB`
4. Create collections: `users` and `healthcares`
5. Get your connection string and update the `MONGO_URI` in `.env`

### Environment Variables

#### Backend (.env)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing
- `PORT`: Server port (default: 5000)

#### Frontend (optional)
- `VITE_API_URL`: Backend API URL (default: http://localhost:5000/api)

## 📚 API Documentation

### Authentication Endpoints

#### POST /api/auth/signup
Register a new user
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### POST /api/auth/login
Login user
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET /api/auth/profile
Get user profile (requires authentication)

### Symptom Endpoints

#### POST /api/symptoms
Create new symptom entry
```json
{
  "symptoms": ["fever", "cough"],
  "notes": "Started yesterday evening",
  "severity": 4,
  "startDate": "2024-01-15",
  "isOngoing": true
}
```

#### GET /api/symptoms
Get user's symptoms (with pagination)
- Query params: `limit`, `skip`, `sort`

#### GET /api/symptoms/:id
Get specific symptom entry

#### PUT /api/symptoms/:id
Update symptom entry

#### DELETE /api/symptoms/:id
Delete symptom entry

#### GET /api/symptoms/stats
Get symptom statistics

## 🧠 AI Suggestion System

The app includes a rules-based suggestion system that provides health recommendations based on symptom combinations:

### Example Rules
- **Fever + Cough**: "Monitor your temperature regularly, get plenty of rest, stay hydrated, and consult a doctor if fever exceeds 38°C or symptoms worsen."
- **Headache + Nausea**: "Rest in a dark, quiet room, stay hydrated, avoid strong smells, and consult a doctor if symptoms persist or worsen."
- **Chest Pain**: "Seek immediate medical attention. Chest pain can be serious and should be evaluated by a healthcare professional right away."

### Adding New Rules
Edit `backend/services/symptomService.js` and add new rules to the `rules` array in the `generateSuggestion` function.

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured for specific origins
- **Error Handling**: Comprehensive error handling and logging

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark/Light Mode**: Automatic theme detection
- **Loading States**: Skeleton loaders and loading indicators
- **Toast Notifications**: Real-time feedback for user actions
- **Form Validation**: Client-side and server-side validation
- **Accessibility**: ARIA labels and keyboard navigation

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment (Heroku)
1. Create a Heroku app
2. Set environment variables in Heroku dashboard
3. Deploy using Git

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to your hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

#### Backend won't start
- Check if MongoDB connection string is correct
- Ensure all environment variables are set
- Check if port 5000 is available

#### Frontend build fails
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version compatibility

#### Database connection issues
- Verify MongoDB Atlas cluster is running
- Check network access settings in MongoDB Atlas
- Ensure connection string includes proper credentials

### Getting Help
- Check the console for error messages
- Review the API documentation
- Open an issue on GitHub

## 🎯 Future Enhancements

- [ ] Email notifications for health reminders
- [ ] Data export functionality
- [ ] Advanced analytics and charts
- [ ] Integration with health devices
- [ ] Multi-language support
- [ ] Offline mode support
- [ ] Push notifications
- [ ] Health goal tracking

## 📞 Support

For support, email support@healthtracker.com or open an issue on GitHub.

---

**Built with ❤️ for better health tracking**
