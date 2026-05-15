# 🌄 Explore Kotli - Tourism Guide Platform

A complete full-stack web application to promote tourism in Kotli, Azad Kashmir.

## 🚀 Live Demo
Not hosted yet - Run locally with instructions below.

## ✨ Features

### For Visitors
- Browse 10+ tourist places with images & descriptions
- Search places in real-time
- Register for tours (saves to database)
- Send contact messages
- Fully responsive on mobile/tablet/desktop

### For Admin
- View all tourist registrations in table
- View all contact messages
- Automatic email notifications for new submissions
- Clean dashboard with sorting

## 🛠️ Tech Stack

**Frontend:** HTML5, Tailwind CSS, JavaScript, Lucide Icons, EmailJS  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, Nodemailer

## 📁 Project Files
explore-kotli/
├── public/
│ ├── index.html (Homepage)
│ ├── places.html (Tourist places gallery)
│ ├── register.html (Registration form)
│ ├── contact.html (Contact form)
│ ├── admin.html (Admin dashboard)
│ ├── css/style.css (Custom styles)
│ ├── js/main.js (Client-side JavaScript)
│ └── images/ (Local images)
├── server.js (Backend API)
├── package.json (Dependencies)
├── .env (Environment variables)
└── README.md

text

## ⚡ Quick Start (5 Minutes)

### Prerequisites
- Node.js installed (Download from nodejs.org)
- MongoDB installed OR MongoDB Atlas account (free)

### Steps

```bash
# 1. Clone or download this repository
git clone https://github.com/YOUR_USERNAME/explore-kotli.git
cd explore-kotli

# 2. Install dependencies
npm install

# 3. Create .env file (copy this exactly)
echo "PORT=3000" > .env
echo "MONGODB_URI=mongodb://127.0.0.1:27017/explore_kotli" >> .env
echo "EMAIL_USER=your_email@gmail.com" >> .env
echo "EMAIL_PASS=your_app_password" >> .env

# 4. Start MongoDB (if local)
# Open new terminal and run: mongod

# 5. Start the server
npm run dev

# 6. Open browser and go to
http://localhost:3000
🔧 Environment Variables Explained
Variable	What it does	Example
PORT	Server port number	3000
MONGODB_URI	Database connection string	mongodb://127.0.0.1:27017/explore_kotli
EMAIL_USER	Gmail address for notifications	yousafnaz556@gmail.com
EMAIL_PASS	Gmail app password (get from Google Account settings)	xyz123abc456
How to Get Gmail App Password
Go to your Google Account

Security → 2-Step Verification (turn ON)

Security → App Passwords

Select "Mail" and "Other" → Generate

Copy the 16-digit password → Use as EMAIL_PASS

📡 API Endpoints
text
POST   /api/register     - Submit tourist registration
POST   /api/contact      - Submit contact message
GET    /api/admin/tourists  - Get all registrations
GET    /api/admin/contacts  - Get all messages
🗺️ Tourist Places Included
Pir Lasura National Park

Tatta Pani Hot Springs

Gulpur Waterfall

Kotli River View Points

Sarsawa Valleys

Teenda Rest House

Khui Ratta Valley

Nergol Waterfall

Thoob Valley

Sarda View Point

📸 Screenshots
Page	Description
Home	Hero section with call-to-action buttons
Places	Grid of 10 destinations with search
Register	Form to plan your trip
Contact	Form to send inquiries
Admin	Dashboard to view all data
🐛 Troubleshooting
Issue: MongoDB connection failed

Solution: Start MongoDB with mongod command OR use MongoDB Atlas cloud

Issue: Email not sending

Solution: Enable 2FA on Gmail and generate App Password (not regular password)

Issue: Port 3000 already in use

Solution: Change PORT in .env file to 3001 or 4000

Issue: Images not loading

Solution: Check internet connection (images from Unsplash) OR download images locally

📝 Scripts
bash
npm start     # Run production server
npm run dev   # Run with auto-reload (nodemon)
🤝 Contributing
Fork the repository

Create new branch (git checkout -b feature-branch)

Commit changes (git commit -m "Add something")

Push to branch (git push origin feature-branch)

Open Pull Request

📧 Contact
Developer: Muhammad Yousaf Naz
Email: yousafnaz556@gmail.com
Location: Kotli, Azad Kashmir, Pakistan

📄 License
MIT License - Free for everyone to use, modify, and distribute.

⭐ Star this repo if you found it useful!
Made with ❤️ for Kotli Tourism

text

---

## LinkedIn Post (Copy-Paste Ready)
🚀 Just launched "Explore Kotli" - A Complete Tourism Management Platform!

I built a full-stack web application that helps tourists discover beautiful places in Kotli, Azad Kashmir and helps administrators manage registrations efficiently.

⚙️ Tech Stack:
• Frontend: HTML, Tailwind CSS, JavaScript, EmailJS
• Backend: Node.js, Express.js, MongoDB
• Email: Nodemailer (Gmail SMTP)

✨ Key Features:
✅ 10+ tourist destinations with detailed info
✅ Real-time search functionality
✅ Tourist registration system
✅ Contact form with email alerts
✅ Admin dashboard to view all data
✅ Fully responsive design
✅ Automatic email notifications

📊 What I Learned:
• Building RESTful APIs with Express
• MongoDB database design & Mongoose ODM
• Integrating email services (Nodemailer + EmailJS)
• Creating responsive layouts with Tailwind CSS
• Managing state between frontend and backend

🔗 GitHub: [Link to your repository]

This project solves a real problem - digitizing tourism management in my hometown Kotli. Instead of manual paperwork, everything is now online and trackable.

Future plans: Payment gateway, user reviews, Google Maps integration, and multi-language support.

#webdevelopment #fullstack #nodejs #mongodb #tailwindcss #javascript #pakistan #tourism #opensource

@mention_relevant_people

text

---

## Package.json (Complete)

```json
{
  "name": "explore-kotli",
  "version": "1.0.0",
  "description": "Tourism guide platform for Kotli, Azad Kashmir",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "keywords": ["tourism", "kotli", "kashmir", "travel", "express", "mongodb"],
  "author": "Muhammad Yousaf Naz",
  "license": "MIT",
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "mongoose": "^7.5.0",
    "nodemailer": "^6.9.4"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
.env Example File
env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/explore_kotli
EMAIL_USER=yousafnaz556@gmail.com
EMAIL_PASS=your_16_digit_app_password_here
Git Commands (Push to GitHub)
bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Explore Kotli Tourism Platform"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/explore-kotli.git

# Push to GitHub
git branch -M main
git push -u origin main
.gitignore File
text
node_modules/
.env
.DS_Store
*.log
dist/
build/
data/
