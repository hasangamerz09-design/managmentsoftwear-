# School Management System - Setup Instructions

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or MongoDB Atlas)

## Setup Steps

### 1. Install MongoDB

**Option A: Local MongoDB**
- Download and install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (free tier available)
4. Click "Connect" and get your connection string
5. Update `server/.env` with your connection string

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Configure Environment Variables
Edit `server/.env` file:

For Local MongoDB:
```
MONGODB_URI=mongodb://localhost:27017/school_management
PORT=5000
```

For MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school_management
PORT=5000
```

### 4. Install Frontend Dependencies
```bash
cd ..
npm install
```

### 5. Run the Application

**Terminal 1 - Start Backend Server:**
```bash
cd server
npm start
```
Server will run on http://localhost:5000

**Terminal 2 - Start Frontend:**
```bash
npm start
```
Frontend will run on http://localhost:3000

## Features
- All data is now stored in MongoDB database
- Data is accessible from any device/account
- Automatic data synchronization
- Bulk import students via CSV
- Search by class or roll number
- Fee payment tracking
- Print student lists

## Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Push your code to GitHub
2. Connect your repository to hosting service
3. Set environment variables (MONGODB_URI)
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Update `.env` with your backend URL:
   ```
   REACT_APP_API_URL=https://your-backend-url.com/api
   ```
2. Build the project: `npm run build`
3. Deploy the `build` folder

## Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is running
- Check your connection string in `.env`
- For Atlas, whitelist your IP address

**CORS Error:**
- Backend already has CORS enabled
- Make sure backend is running on port 5000

**Port Already in Use:**
- Change PORT in `server/.env`
- Update REACT_APP_API_URL in frontend `.env`
