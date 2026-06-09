# Physics Society Backend Server

A modern Express.js backend server for the Physics Society website built with ES6 modules, MongoDB, and comprehensive authentication.

## 🚀 Features

- **Modern ES6 Modules**: Uses import/export syntax instead of require
- **Authentication System**: JWT-based auth with user roles
- **Event Management**: Create, manage, and register for events
- **User Management**: Profile management and admin controls
- **Security**: CORS and input validation
- **Database**: MongoDB with Mongoose ODM
- **Next.js Compatible**: Structured for easy integration with Next.js frontend

## 📁 Project Structure

```
src/
├── index.js              # Main server entry point
├── config/
│   └── database.js       # Database configuration
├── controllers/
│   ├── auth.js          # Authentication logic
│   ├── users.js         # User management
│   └── events.js        # Event management
├── middleware/
│   ├── auth.js          # JWT authentication middleware
│   ├── errorHandler.js  # Global error handling
│   └── notFound.js      # 404 handler
├── models/
│   ├── User.js          # User schema
│   └── Event.js         # Event schema
├── routes/
│   ├── auth.js          # Authentication routes
│   ├── users.js         # User routes
│   └── events.js        # Event routes
└── utils/
    └── helpers.js       # Utility functions
```

## 🛠 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pupsBackend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/physics_society
   JWT_SECRET=your_very_long_and_secure_jwt_secret_key
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system

5. **Run the server**
   ```bash
   # Development mode with nodemon
   npm run dev
   
   # Production mode
   npm start
   ```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/me` - Get current user profile (Protected)

### Events
- `GET /api/events` - Get all events (Public)
- `GET /api/events/:id` - Get single event (Public)
- `POST /api/events` - Create event (Protected)
- `PATCH /api/events/:id` - Update event (Protected)
- `DELETE /api/events/:id` - Delete event (Protected)

## 🔐 Authentication

All protected routes require a valid JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

Protected routes are marked with "(Protected)" in the endpoints list above.

## 🔐 User Roles

- **Member**: Default role, can register for events and manage own profile
- **Moderator**: Can create and manage events
- **Admin**: Full access to all resources


### Environment Variables for Production

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_super_secure_jwt_secret
FRONTEND_URL=https://your-frontend-domain.com
```

## 🔧 Development

### Adding New Models

1. Create model in `src/models/`
2. Create corresponding controller in `src/controllers/`
3. Create routes in `src/routes/`
4. Add routes to main `src/index.js`

### Code Style

- Use ES6 modules (import/export)
- Follow consistent naming conventions
- Add proper error handling
- Include input validation
- Document API endpoints

## 📦 Dependencies

### Production
- **express**: Web framework
- **mongoose**: MongoDB ODM
- **jsonwebtoken**: JWT authentication
- **bcryptjs**: Password hashing
- **cors**: Cross-origin requests
- **dotenv**: Environment variables
- **express-validator**: Input validation
- **morgan**: HTTP request logger

### Development
- **nodemon**: Auto-restart server
- **jest**: Testing framework
- **supertest**: HTTP testing
- **eslint**: Code linting

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
