require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Database Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/explore_kotli';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Mongoose Models
const TouristSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  country: { type: String, required: true },
  visitDate: { type: Date, required: true },
  visitorsCount: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});
const Tourist = mongoose.model('Tourist', TouristSchema);

const ContactSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
const Contact = mongoose.model('Contact', ContactSchema);

// Email Setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'yousafnaz556@gmail.com',
    pass: process.env.EMAIL_PASS || 'your_app_password_here' // Needs to be configured in .env
  }
});

// Helper function to send email
const sendEmailNotification = async (subject, htmlContent) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'yousafnaz556@gmail.com',
      to: 'yousafnaz556@gmail.com',
      subject: subject,
      html: htmlContent
    };
    await transporter.sendMail(mailOptions);
    console.log(`Email sent: ${subject}`);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

// API Routes

// 1. Register Tourist
app.post('/api/register', async (req, res) => {
  try {
    const newTourist = new Tourist(req.body);
    await newTourist.save();

    // Send Email
    const emailHtml = `
      <h3>New Tourist Registration</h3>
      <p><strong>Name:</strong> ${newTourist.fullName}</p>
      <p><strong>Email:</strong> ${newTourist.email}</p>
      <p><strong>Phone:</strong> ${newTourist.phone}</p>
      <p><strong>Country:</strong> ${newTourist.country}</p>
      <p><strong>Date of Visit:</strong> ${new Date(newTourist.visitDate).toLocaleDateString()}</p>
      <p><strong>Visitors:</strong> ${newTourist.visitorsCount}</p>
    `;
    await sendEmailNotification('New Tourist Registration - Explore Kotli', emailHtml);

    res.status(201).json({ message: 'Registration successful', tourist: newTourist });
  } catch (error) {
    res.status(500).json({ error: 'Failed to register tourist' });
  }
});

// 2. Contact Request
app.post('/api/contact', async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    await newContact.save();

    // Send Email
    const emailHtml = `
      <h3>New Contact Request</h3>
      <p><strong>Name:</strong> ${newContact.fullName}</p>
      <p><strong>Email:</strong> ${newContact.email}</p>
      <p><strong>Message:</strong></p>
      <p>${newContact.message}</p>
    `;
    await sendEmailNotification('New Contact Request - Explore Kotli', emailHtml);

    res.status(201).json({ message: 'Message sent successfully', contact: newContact });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// 3. Admin Routes
app.get('/api/admin/tourists', async (req, res) => {
  try {
    const tourists = await Tourist.find().sort({ createdAt: -1 });
    res.json(tourists);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tourists' });
  }
});

app.get('/api/admin/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

// Catch-all route to serve the index.html for unknown paths (SPA-like behavior or generic pages)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
