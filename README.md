# User Profile Management System

A comprehensive user authentication and profile management web application built with modern web technologies.

## 🚀 Features

### Core Features
- ✅ **User Registration** - Secure account creation with validation
- ✅ **User Authentication** - Login/logout with session management
- ✅ **Profile Management** - Update personal information and bio
- ✅ **Account Settings** - Password updates and preferences
- ✅ **Protected Pages** - Access control for authenticated users
- ✅ **Security Features** - Account lockout after failed attempts
- ✅ **Responsive Design** - Mobile-friendly interface

### Security Features
- Password hashing with bcrypt
- Session-based authentication
- Account lockout after 5 failed login attempts
- Input validation and sanitization
- CSRF protection with secure cookies
- Password strength requirements

### User Interface
- Modern, gradient-based design
- Font Awesome icons
- Interactive forms with real-time validation
- Success/error notifications
- Smooth animations and transitions
- Mobile-responsive layout

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **express-session** - Session management
- **connect-mongo** - MongoDB session store
- **dotenv** - Environment variables

### Frontend
- **HTML5** - Markup
- **CSS3** - Modern styling with gradients and animations
- **JavaScript (ES6+)** - Client-side functionality
- **Font Awesome** - Icons

### Development Tools
- **Git** - Version control
- **npm** - Package management

## 📁 Project Structure

```
user-profile-management/
│
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── README.md             # Project documentation
├── .env                  # Environment variables
│
├── middleware/
│   └── authMiddleware.js  # Authentication middleware
│
├── models/
│   └── User.js           # User model with schema
│
├── routes/
│   └── auth.js           # Authentication and API routes
│
├── views/                # HTML templates
│   ├── login.html        # Login page
│   ├── register.html     # Registration page
│   ├── dashboard.html    # Protected dashboard
│   ├── profile.html      # User profile page
│   └── settings.html     # Account settings
│
└── public/               # Static assets
    ├── css/
    │   └── style.css     # Main stylesheet
    └── js/
        ├── validation.js  # Form validation
        ├── dashboard.js   # Dashboard functionality
        ├── profile.js     # Profile page features
        └── settings.js    # Settings page features
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd user-profile-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/user_profile_db
   SESSION_SECRET=your_super_secret_session_key
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system

5. **Run the application**
   ```bash
   npm start
   ```

6. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## 🖥️ Usage

### Registration
1. Navigate to `/register`
2. Fill in your full name, email, and password
3. Password must be at least 6 characters with uppercase, lowercase, and numbers
4. Submit the form to create your account

### Login
1. Navigate to `/login` 
2. Enter your email and password
3. Access is granted to protected pages upon successful authentication

### Dashboard
- Overview of account information
- Quick access to profile and settings
- Security status display

### Profile Management
- Update personal information (name, phone, bio)
- View account statistics
- Real-time form validation

### Settings
- Change password with strength meter
- Update notification preferences
- Account management (deactivate/delete)

## 🔒 Security Features

### Password Security
- Minimum 6 characters required
- Must contain uppercase, lowercase, and numbers
- Passwords hashed with bcrypt (salt rounds: 12)
- Password strength meter with real-time feedback

### Account Protection
- Account lockout after 5 failed login attempts
- Locked accounts automatically unlock after 2 hours
- Session timeout after 1 week of inactivity
- Secure session cookies with httpOnly flag

### Input Validation
- Server-side validation for all inputs
- Email format validation
- XSS protection through input sanitization
- SQL injection prevention with Mongoose ODM

## 🎨 UI/UX Features

### Design Elements
- Modern gradient backgrounds
- Card-based layout design
- Consistent color scheme (#667eea primary)
- Smooth hover effects and transitions
- Font Awesome icons throughout

### Interactive Features
- Real-time form validation
- Password strength indicator
- Success/error toast notifications
- Loading states for async operations
- Character counters for text areas

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface elements
- Optimized for all screen sizes

## 📊 API Endpoints

### Authentication
- `GET /login` - Login page
- `POST /login` - Authenticate user
- `GET /register` - Registration page
- `POST /register` - Create new user
- `GET /logout` - Logout user

### User Management
- `GET /api/user` - Get user profile
- `PUT /api/user` - Update profile
- `PUT /api/user/password` - Change password
- `PUT /api/user/preferences` - Update preferences
- `POST /api/user/deactivate` - Deactivate account
- `DELETE /api/user` - Delete account

### Protected Pages
- `GET /dashboard` - User dashboard
- `GET /profile` - Profile management
- `GET /settings` - Account settings

## 👨‍💻 Author

**Abdul Wahab Subhani**

---

**🎉 The User Profile Management System is now fully functional with all required features implemented!**
