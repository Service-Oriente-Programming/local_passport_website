# Local Passport Website

## Student Information
- **Student ID:** 22684591
- **Full Name:** Tran Thi Thanh Thao
- **Course:** Service-Oriented Programming

## 🚀 Quick Demo

### Live Application Links
- **🏠 Registration:** [http://localhost:3000/register](http://localhost:3000/register)
- **🔐 Login:** [http://localhost:3000/login](http://localhost:3000/login)
- **👤 Profile:** [http://localhost:3000/profile](http://localhost:3000/profile) *(requires login)*

### One-Command Start
```bash
npm run quick
```
**User Journey:**
1. **Start:** Visit `http://localhost:3000/register`
2. **Register:** Create account → Redirect to login
3. **Login:** Authenticate → Redirect to profile
4. **Profile:** View dashboard → Click logout
5. **Logout:** End session → Redirect to login

## API Endpoints & Test Results

### 1. Register User
- **POST** `/register`
- **Description:** Create a new user account
- **Request Body:**
  ```
  username: string
  password: string
  ```
- **Response:** Redirect to login page on success

**Test Result:**
![Registration Test](public/results/image.png)

### 2. Login User
- **POST** `/login`
- **Description:** Authenticate user and create session
- **Request Body:**
  ```
  username: string
  password: string
  ```
- **Response:** Redirect to profile page on success, login page on failure

**Test Result:**
![Login Test](public/results/image-1.png)

### 3. Logout User
- **GET** `/logout`
- **Description:** End user session
- **Response:** Redirect to login page

**Test Result:**
![Logout Test](public/results/image-2.png)

### 4. Get User Profile (Protected)
- **GET** `/profile`
- **Description:** Get authenticated user's profile
- **Headers:** Requires session cookie
- **Response:** Renders profile page with user data

**Test Result:**
![Profile Test](public/results/image-3.png)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- npm or yarn

### Quick Setup
```bash
# 1. Install dependencies
npm install

# 2. Start MongoDB
brew services start mongodb-community@6.0

# 3. Start the application
npm start
```

## Technology Stack
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Passport.js** - Authentication middleware
- **MongoDB** - Database
- **bcryptjs** - Password hashing
- **EJS** - Template engine

## Security Features
- Passwords are hashed using bcryptjs with salt rounds of 10
- Session-based authentication with express-session
- Protected routes with authentication middleware
- Secure password comparison using bcrypt.compare()

## Database Schema
```javascript
{
  username: String (required, unique),
  password: String (required, hashed)
}
```

## Troubleshooting
- **MongoDB Connection:** Ensure MongoDB is running on localhost:27017
- **Session Issues:** Check browser cookies and session configuration
- **ETIMEDOUT Error:** Restart MongoDB service and verify connection string
