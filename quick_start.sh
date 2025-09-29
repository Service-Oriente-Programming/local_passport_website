#!/bin/bash

# Local Passport Website Quick Start Script
# Student ID: 22684591
# Full Name: Tran Thi Thanh Thao
# Course: Service-Oriented Programming

echo "🚀 Local Passport Website Quick Start"
echo "Student ID: 22684591 | Name: Tran Thi Thanh Thao"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Starting MongoDB..."
    brew services start mongodb-community@6.0
    sleep 3
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start the server in background
echo "🔄 Starting server..."
node app.js &
SERVER_PID=$!

# Wait for server to start
echo "⏳ Waiting for server to start..."
sleep 3

# Check if server is running
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Server is running on localhost:3000"
    echo ""
    echo "🌐 Open these links in your browser:"
    echo "   🏠 Registration: http://localhost:3000/register"
    echo "   🔐 Login: http://localhost:3000/login"
    echo "   👤 Profile: http://localhost:3000/profile"
    echo ""
    echo "🧪 Run demo script:"
    echo "   node demo.js"
    echo ""
    echo "📱 Or test with curl:"
    echo "   curl http://localhost:3000/register"
    echo ""
    echo "Press Ctrl+C to stop the server"
    
    # Keep script running
    wait $SERVER_PID
else
    echo "❌ Server failed to start"
    kill $SERVER_PID 2>/dev/null
    exit 1
fi
