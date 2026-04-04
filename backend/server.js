// ============================================================
// Backend API Server - Express + Nodemailer
// ============================================================

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// SMTP Transporter Configuration
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify SMTP connection on startup
transporter.verify((error, success) => {
  if (error) {
    console.error('SMTP Connection Error:', error);
  } else {
    console.log('SMTP Server Ready to Send Emails');
  }
});

// ============================================================
// Email Sending Endpoint
// ============================================================
app.post('/api/send-email', async (req, res) => {
  try {
    const { to, subject, html, from } = req.body;

    // Validate required fields
    if (!to || !subject || !html) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: to, subject, html',
      });
    }

    // Email options
    const mailOptions = {
      from: from || `"Study Bridge Consulting" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
      replyTo: process.env.SMTP_USER,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);

    console.log('Email sent successfully:', info.messageId);

    res.status(200).json({
      success: true,
      message: 'Email sent successfully',
      messageId: info.messageId,
    });
  } catch (error) {
    console.error('Email sending failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: error.message,
    });
  }
});

// ============================================================
// Bulk Email Endpoint (for contact form)
// ============================================================
app.post('/api/send-contact-emails', async (req, res) => {
  try {
    const { adminEmail, userEmail } = req.body;

    if (!adminEmail || !userEmail) {
      return res.status(400).json({
        success: false,
        message: 'Missing adminEmail or userEmail data',
      });
    }

    // Send admin notification
    const adminMailOptions = {
      from: `"Study Bridge Consulting" <${process.env.SMTP_USER}>`,
      to: adminEmail.to,
      subject: adminEmail.subject,
      html: adminEmail.html,
      replyTo: adminEmail.replyTo,
    };

    // Send user confirmation
    const userMailOptions = {
      from: `"Study Bridge Consulting" <${process.env.SMTP_USER}>`,
      to: userEmail.to,
      subject: userEmail.subject,
      html: userEmail.html,
      replyTo: process.env.SMTP_USER,
    };

    // Send both emails
    const [adminResult, userResult] = await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ]);

    console.log('Contact form emails sent:');
    console.log('- Admin:', adminResult.messageId);
    console.log('- User:', userResult.messageId);

    res.status(200).json({
      success: true,
      message: 'Both emails sent successfully',
      adminSent: true,
      userSent: true,
      adminMessageId: adminResult.messageId,
      userMessageId: userResult.messageId,
    });
  } catch (error) {
    console.error('Contact form email sending failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send emails',
      error: error.message,
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    smtpConfigured: !!process.env.SMTP_USER && !!process.env.SMTP_PASS,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Study Bridge API Server running on port ${PORT}`);
  console.log(`Email endpoint: http://localhost:${PORT}/api/send-email`);
});

module.exports = app;
