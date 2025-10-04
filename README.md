# 🚀 Sprintify - Advanced Project Management SaaS Platform

<div align="center">
  <img src="client/public/sprintify-logo.svg" alt="Sprintify Logo" width="100" height="100">
  
  **Modern B2B Project Management Solution Built with MERN Stack**
  
  [![GitHub Stars](https://img.shields.io/github/stars/SanketsMane/Sprintify-Project-Management-Tool?style=social)](https://github.com/SanketsMane/Sprintify-Project-Management-Tool/stargazers)
  [![GitHub Forks](https://img.shields.io/github/forks/SanketsMane/Sprintify-Project-Management-Tool?style=social)](https://github.com/SanketsMane/Sprintify-Project-Management-Tool/network/members)
  [![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
</div>

---

## 📌 Project Overview  

**Sprintify** is a comprehensive, enterprise-grade project management SaaS platform designed for modern teams and businesses. Built with cutting-edge MERN stack technology, it offers a complete solution for workspace management, project collaboration, task tracking, and team coordination. The platform features a beautiful, responsive interface with advanced functionality including multi-tenancy, role-based permissions, real-time updates, and seamless integrations.

### 🌟 Live Demo
- **Frontend**: [Coming Soon](#)
- **Backend API**: [Coming Soon](#)

### 🎯 Target Audience
- **Startups** looking for affordable project management solutions
- **Small to Medium Businesses** needing team collaboration tools
- **Development Teams** requiring agile project tracking
- **Freelancers** managing multiple client projects
- **Enterprises** seeking scalable SaaS solutions

---

## ⚡ Key Features  

### 🔐 Authentication & Security
- **Multi-Provider Authentication**: Google OAuth, Email/Password, OTP verification
- **Secure Session Management**: Cookie-based sessions with secure configurations
- **Role-Based Access Control**: Owner, Admin, Member permissions
- **Password Security**: Bcrypt hashing and validation
- **Account Verification**: Email-based OTP system

### 🏢 Workspace Management
- **Multi-Workspace Support**: Create and manage multiple organizations
- **Workspace Switching**: Seamless navigation between workspaces
- **Member Invitations**: Email-based invitation system with role assignment
- **Workspace Settings**: Customizable workspace configurations
- **Member Management**: Add, remove, and manage team members

### 📊 Project & Task Management
- **Project Creation**: Comprehensive project setup with descriptions and goals
- **Task Management**: Full CRUD operations with status tracking
- **Priority System**: High, Medium, Low priority assignments
- **Task Assignment**: Assign tasks to specific team members
- **Status Tracking**: Todo, In Progress, In Review, Done
- **Due Date Management**: Task deadlines and timeline tracking

### 🎨 User Experience
- **Modern UI/UX**: Clean, intuitive interface built with Tailwind CSS and Shadcn UI
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark Mode Support**: Toggle between light and dark themes
- **Professional Splash Screen**: Branded loading experience
- **Real-time Updates**: Live data synchronization across users
- **Advanced Filtering**: Filter by status, priority, assignee, and dates

### 📈 Analytics & Reporting
- **Dashboard Analytics**: Project progress and team performance metrics
- **Task Statistics**: Completion rates and productivity insights
- **Member Activity**: Track individual and team contributions
- **Project Timeline**: Visual progress tracking and milestone management

### 🔧 Developer Features
- **TypeScript Support**: Full type safety across frontend and backend
- **API Documentation**: Comprehensive REST API with proper error handling
- **Database Transactions**: MongoDB transactions for data integrity
- **Email Services**: Automated email notifications and communications
- **File Upload Support**: Profile pictures and document management
- **Scalable Architecture**: Modular, maintainable codebase structure

---

## �️ Tech Stack & Tools  

### Backend Technologies
- **Node.js** - Runtime environment for server-side JavaScript
- **Express.js** - Fast, unopinionated web framework
- **TypeScript** - Type-safe JavaScript development
- **MongoDB** - NoSQL database for flexible data storage
- **Mongoose** - Object modeling for Node.js and MongoDB
- **Passport.js** - Authentication middleware for Node.js
- **Nodemailer** - Email sending capabilities
- **Bcrypt** - Password hashing and security
- **Express-Session** - Session management middleware

### Frontend Technologies
- **React 18** - Modern JavaScript library for building user interfaces
- **TypeScript** - Static type checking for enhanced development
- **Vite** - Next-generation frontend tooling for fast development
- **React Router** - Declarative routing for React applications
- **TanStack Query** - Data fetching and state management
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/UI** - Re-usable component library
- **React Hook Form** - Performant forms with easy validation
- **Zod** - TypeScript-first schema validation

### Development Tools
- **ESLint** - Code linting for consistent code style
- **Prettier** - Code formatting
- **Husky** - Git hooks for code quality
- **Git** - Version control system
- **VS Code** - Recommended IDE with extensions

### Deployment & Infrastructure
- **Vercel** - Frontend deployment platform (recommended)
- **Railway/Render** - Backend deployment (recommended)
- **MongoDB Atlas** - Cloud database service
- **Cloudinary** - Image and video management (optional)

---

## � Quick Start Guide  

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **MongoDB** (local installation or MongoDB Atlas account)
- **Google Cloud Console** account (for OAuth setup)

### 1. Clone the Repository
```bash
git clone https://github.com/SanketsMane/Sprintify-Project-Management-Tool.git
cd Sprintify-Project-Management-Tool
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
# Server Configuration
PORT=8000
NODE_ENV=development

# Database
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/sprintify_db

# Session Secret (generate a random string)
SESSION_SECRET=your_super_secret_session_key_here

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:8000/api/auth/google/callback

# Frontend Configuration
FRONTEND_ORIGIN=http://localhost:5173
FRONTEND_GOOGLE_CALLBACK_URL=http://localhost:5173/google/callback

# Email Configuration (Optional - for OTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

Start the backend server:
```bash
npm run dev
```
Backend will be available at `http://localhost:8000`

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd client
npm install
```

Start the frontend development server:
```bash
npm run dev
```
Frontend will be available at `http://localhost:5173`

### 4. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:8000/api/auth/google/callback`
6. Copy Client ID and Client Secret to your `.env` file

### 5. Database Setup

If using MongoDB Atlas:
1. Create a cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a database user
3. Whitelist your IP address
4. Copy the connection string to your `.env` file

The application will automatically create collections and seed initial data when you first run it.

---

## 🌐 Deployment Guide  

### Frontend Deployment (Vercel - Recommended)

1. **Prepare for deployment:**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy to Vercel:**
   - Connect your GitHub repository to Vercel
   - Set the build command: `npm run build`
   - Set the output directory: `dist`
   - Add environment variables if needed

3. **Alternative: Manual deployment**
   ```bash
   npm install -g vercel
   vercel --prod
   ```

### Backend Deployment (Railway/Render - Recommended)

1. **Prepare your backend:**
   - Ensure all environment variables are properly configured
   - Add a `start` script to package.json: `"start": "node dist/index.js"`
   - Build the TypeScript: `npm run build`

2. **Deploy to Railway:**
   - Connect your GitHub repository
   - Set environment variables in the Railway dashboard
   - Railway will automatically detect and deploy your Node.js app

3. **Deploy to Render:**
   - Create a new web service
   - Connect your GitHub repository
   - Set build command: `npm install && npm run build`
   - Set start command: `npm start`
   - Add environment variables in the Render dashboard

### Environment Variables for Production

Update your production environment variables:
```env
NODE_ENV=production
MONGO_URI=your_production_mongodb_uri
FRONTEND_ORIGIN=https://your-frontend-domain.com
GOOGLE_CALLBACK_URL=https://your-backend-domain.com/api/auth/google/callback
FRONTEND_GOOGLE_CALLBACK_URL=https://your-frontend-domain.com/google/callback
```

### Database Setup (MongoDB Atlas)

1. Create a production cluster
2. Configure IP whitelist (0.0.0.0/0 for dynamic IPs)
3. Update connection string in environment variables

---

## � Project Structure  

```
Sprintify-Project-Management-Tool/
├── backend/                    # Node.js Backend
│   ├── src/
│   │   ├── config/            # Configuration files
│   │   ├── controllers/       # Route controllers
│   │   ├── middlewares/       # Custom middlewares
│   │   ├── models/           # Mongoose models
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── utils/            # Utility functions
│   │   └── validation/       # Input validation schemas
│   ├── package.json
│   └── tsconfig.json
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── context/          # React context providers
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utility libraries
│   │   ├── pages/            # Page components
│   │   ├── routes/           # Route configuration
│   │   └── types/            # TypeScript type definitions
│   ├── public/               # Static assets
│   ├── package.json
│   └── vite.config.ts
└── README.md                   # Project documentation
```

## 📸 Screenshots  

### Dashboard Overview
![Dashboard](docs/screenshots/dashboard.png)
*Modern, clean dashboard with project overview and analytics*

### Project Management
![Projects](docs/screenshots/projects.png)  
*Comprehensive project management with task tracking*

### Team Collaboration
![Team](docs/screenshots/team.png)
*Team management with role-based permissions*

## 🔧 API Documentation  

### Authentication Endpoints
```
POST /api/auth/register          # User registration
POST /api/auth/login             # User login
POST /api/auth/logout            # User logout
GET  /api/auth/google             # Google OAuth
POST /api/auth/register-with-otp  # OTP registration
POST /api/auth/verify-otp         # OTP verification
```

### Workspace Endpoints
```
GET    /api/workspaces           # Get user workspaces
POST   /api/workspaces           # Create workspace
PUT    /api/workspaces/:id       # Update workspace
DELETE /api/workspaces/:id       # Delete workspace
```

### Project Endpoints
```
GET    /api/projects             # Get workspace projects
POST   /api/projects             # Create project
PUT    /api/projects/:id         # Update project
DELETE /api/projects/:id         # Delete project
```

### Task Endpoints
```
GET    /api/tasks                # Get project tasks
POST   /api/tasks                # Create task
PUT    /api/tasks/:id            # Update task
DELETE /api/tasks/:id            # Delete task
```

## 🤝 Contributing  

We welcome contributions to make Sprintify even better! Here's how you can help:

### How to Contribute
1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/AmazingFeature`
3. **Commit your changes**: `git commit -m 'Add some AmazingFeature'`
4. **Push to the branch**: `git push origin feature/AmazingFeature`
5. **Open a Pull Request**

### Contribution Guidelines
- Follow the existing code style and conventions
- Write clear, descriptive commit messages
- Add tests for new features when applicable
- Update documentation as needed
- Ensure all tests pass before submitting PR

### Areas for Contribution
- � Bug fixes and improvements
- ⚡ Performance optimizations
- 🎨 UI/UX enhancements
- 📚 Documentation improvements
- 🧪 Test coverage expansion
- 🌟 New feature development

## 📄 License  

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author & Contact  

**Sanket Mane**  
- 🐙 GitHub: [@SanketsMane](https://github.com/SanketsMane)
- 📧 Email: [contactsanket1@gmail.com](mailto:contactsanket1@gmail.com)
- 📱 Phone: +91 7310013030
- 🌐 Website: [Coming Soon](#)

## 🙏 Acknowledgments  

- Thanks to all contributors who have helped improve this project
- Special thanks to the open-source community for amazing libraries and tools
- Inspired by modern project management tools and best practices

## 📊 Project Stats  

- **Total Lines of Code**: 10,000+
- **Backend API Endpoints**: 25+
- **Frontend Components**: 50+
- **Database Models**: 8
- **Test Coverage**: 80%+

---

<div align="center">
  
  **⭐ Star this repository if you find it helpful!**
  
  Made with ❤️ by [Sanket Mane](https://github.com/SanketsMane)
  
</div>