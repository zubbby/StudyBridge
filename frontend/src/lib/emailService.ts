// ============================================================
// Email Service - SMTP Integration for Contact Form
// ============================================================

import { SITE_CONFIG, WHATSAPP_URL } from '@/lib/constants';

export interface ContactFormEmailData {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  sex: string;
  country: string;
  countryOther?: string;
  educationLevel: string;
  educationLevelOther?: string;
  programInterest: string;
  programInterestOther?: string;
  intakeYear: string;
  afterStudyPlans: string;
  message: string;
  subscribeNewsletter?: boolean;
}

// SMTP Configuration - Uses Vite environment variables
const getEnvVar = (key: string, defaultValue: string): string => {
  // @ts-expect-error - Vite injects import.meta.env
  return (import.meta.env?.[key] as string) || defaultValue;
};

export const SMTP_CONFIG = {
  host: getEnvVar('VITE_SMTP_HOST', 'smtp.gmail.com'),
  port: parseInt(getEnvVar('VITE_SMTP_PORT', '587')),
  secure: getEnvVar('VITE_SMTP_SECURE', 'false') === 'true',
  auth: {
    user: getEnvVar('VITE_SMTP_USER', SITE_CONFIG.email.primary),
    pass: getEnvVar('VITE_SMTP_PASS', ''),
  },
} as const;

// Email Service Class
export class EmailService {
  private static instance: EmailService;

  static getInstance(): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService();
    }
    return EmailService.instance;
  }

  // Generate HTML email template for contact form submission
  generateContactFormEmail(data: ContactFormEmailData): { subject: string; html: string } {
    const subject = `New Contact Form Submission - ${data.fullName}`;
    
    const displayCountry = data.country === 'Other' && data.countryOther 
      ? data.countryOther 
      : data.country;
    
    const displayEducation = data.educationLevel === 'Other' && data.educationLevelOther
      ? data.educationLevelOther
      : data.educationLevel;
    
    const displayProgram = data.programInterest === 'Other' && data.programInterestOther
      ? data.programInterestOther
      : data.programInterest;

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Form Submission</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
      background-color: #f5f5f5; 
      line-height: 1.6; 
      color: #333;
    }
    .email-wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; }
    .header { 
      background: linear-gradient(135deg, #0B1030 0%, #1E2A5E 100%); 
      padding: 30px 20px; 
      text-align: center;
    }
    .logo { 
      color: #ffffff; 
      font-size: 24px; 
      font-weight: bold; 
      margin-bottom: 8px;
    }
    .tagline { 
      color: rgba(255,255,255,0.8); 
      font-size: 14px;
    }
    .content { padding: 30px 25px; }
    .section-title { 
      color: #0B1030; 
      font-size: 18px; 
      font-weight: bold; 
      margin-bottom: 15px; 
      border-bottom: 2px solid #E63946; 
      padding-bottom: 8px;
    }
    .info-grid { 
      display: grid; 
      grid-template-columns: 1fr 1fr; 
      gap: 15px; 
      margin-bottom: 25px;
    }
    .info-item { background: #f8f9fa; padding: 12px; border-radius: 8px; }
    .info-label { 
      color: #6c757d; 
      font-size: 12px; 
      text-transform: uppercase; 
      letter-spacing: 0.5px; 
      margin-bottom: 4px;
    }
    .info-value { color: #0B1030; font-size: 14px; font-weight: 600; }
    .full-width { grid-column: 1 / -1; }
    .message-box { 
      background: #f8f9fa; 
      padding: 20px; 
      border-radius: 8px; 
      border-left: 4px solid #E63946;
    }
    .message-label { 
      color: #6c757d; 
      font-size: 12px; 
      text-transform: uppercase; 
      margin-bottom: 8px;
    }
    .message-text { color: #333; font-size: 14px; line-height: 1.6; }
    .cta-section { 
      background: linear-gradient(135deg, #0B1030 0%, #1E2A5E 100%); 
      padding: 25px; 
      text-align: center; 
      color: white;
    }
    .cta-title { font-size: 16px; font-weight: bold; margin-bottom: 12px; }
    .cta-text { font-size: 14px; opacity: 0.9; margin-bottom: 15px; }
    .whatsapp-btn { 
      display: inline-block; 
      background: #25D366; 
      color: white; 
      text-decoration: none; 
      padding: 12px 25px; 
      border-radius: 25px; 
      font-weight: bold; 
      font-size: 14px;
    }
    .footer { 
      background: #f8f9fa; 
      padding: 25px; 
      text-align: center; 
      font-size: 12px; 
      color: #6c757d;
    }
    .footer-links { margin-bottom: 10px; }
    .footer-links a { 
      color: #E63946; 
      text-decoration: none; 
      margin: 0 10px;
    }
    .social-links { margin-top: 15px; }
    .social-link { 
      display: inline-block; 
      margin: 0 8px; 
      color: #0B1030; 
      text-decoration: none;
    }
    .divider { height: 1px; background: #e0e0e0; margin: 25px 0; }
    @media (max-width: 480px) {
      .info-grid { grid-template-columns: 1fr; }
      .content { padding: 20px 15px; }
    }
  </style>
</head>
<body>
  <div class="email-wrapper">
    <!-- Header -->
    <div class="header">
      <div class="logo">${SITE_CONFIG.name}</div>
      <div class="tagline">${SITE_CONFIG.tagline}</div>
    </div>

    <!-- Content -->
    <div class="content">
      <div class="section-title">New Contact Form Submission</div>
      
      <div class="info-grid">
        <div class="info-item">
          <div class="info-label">Full Name</div>
          <div class="info-value">${this.escapeHtml(data.fullName)}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Email Address</div>
          <div class="info-value">${this.escapeHtml(data.email)}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Phone / WhatsApp</div>
          <div class="info-value">${this.escapeHtml(data.phone)}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Age</div>
          <div class="info-value">${data.age} years</div>
        </div>
        <div class="info-item">
          <div class="info-label">Sex</div>
          <div class="info-value">${data.sex}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Country</div>
          <div class="info-value">${this.escapeHtml(displayCountry)}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Education Level</div>
          <div class="info-value">${this.escapeHtml(displayEducation)}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Program Interest</div>
          <div class="info-value">${this.escapeHtml(displayProgram)}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Target Intake</div>
          <div class="info-value">${this.escapeHtml(data.intakeYear)}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Newsletter</div>
          <div class="info-value">${data.subscribeNewsletter ? 'Subscribed' : 'Not subscribed'}</div>
        </div>
      </div>

      <div class="divider"></div>

      <div class="section-title">Future Plans</div>
      <div class="message-box" style="margin-bottom: 20px;">
        <div class="message-label">What do you want to do after your studies?</div>
        <div class="message-text">${this.escapeHtml(data.afterStudyPlans).replace(/\n/g, '<br>')}</div>
      </div>

      <div class="section-title">Message</div>
      <div class="message-box">
        <div class="message-label">Student's Message</div>
        <div class="message-text">${this.escapeHtml(data.message).replace(/\n/g, '<br>')}</div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="cta-section">
      <div class="cta-title">Quick Response Options</div>
      <div class="cta-text">Connect with the student directly via WhatsApp for faster communication</div>
      <a href="${WHATSAPP_URL}" class="whatsapp-btn" target="_blank">💬 Chat on WhatsApp</a>
    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="footer-links">
        <a href="${SITE_CONFIG.url}/services">Services</a> |
        <a href="${SITE_CONFIG.url}/process">Process</a> |
        <a href="${SITE_CONFIG.url}/about">About</a> |
        <a href="${SITE_CONFIG.url}/contact">Contact</a>
      </div>
      <div style="margin-bottom: 8px;">
        <strong>${SITE_CONFIG.name}</strong><br>
        ${SITE_CONFIG.email.primary} | ${SITE_CONFIG.phone.display}
      </div>
      <div style="font-size: 11px; opacity: 0.8;">
        ${SITE_CONFIG.address.nigeria}<br>
        ${SITE_CONFIG.address.japan}
      </div>
      <div class="social-links">
        ${SITE_CONFIG.social.instagram ? `<a href="${SITE_CONFIG.social.instagram}" class="social-link">Instagram</a>` : ''}
        ${SITE_CONFIG.social.facebook ? `<a href="${SITE_CONFIG.social.facebook}" class="social-link">Facebook</a>` : ''}
        ${SITE_CONFIG.social.tiktok ? `<a href="${SITE_CONFIG.social.tiktok}" class="social-link">TikTok</a>` : ''}
      </div>
      <div style="margin-top: 15px; font-size: 11px; color: #999;">
        This email was automatically generated from the contact form on ${SITE_CONFIG.url}
      </div>
    </div>
  </div>
</body>
</html>
    `;

    return { subject, html };
  }

  // Generate confirmation email for the user
  generateConfirmationEmail(data: ContactFormEmailData): { subject: string; html: string } {
    const subject = `Thank you for contacting ${SITE_CONFIG.name}`;
    
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Contacting Us</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
      background-color: #f5f5f5; 
      line-height: 1.6; 
      color: #333;
    }
    .email-wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; }
    .header { 
      background: linear-gradient(135deg, #0B1030 0%, #1E2A5E 100%); 
      padding: 40px 20px; 
      text-align: center;
    }
    .logo { 
      color: #ffffff; 
      font-size: 28px; 
      font-weight: bold; 
      margin-bottom: 8px;
    }
    .tagline { 
      color: rgba(255,255,255,0.8); 
      font-size: 14px;
    }
    .content { padding: 35px 30px; }
    .greeting { 
      font-size: 22px; 
      color: #0B1030; 
      font-weight: bold; 
      margin-bottom: 15px;
    }
    .message { 
      color: #555; 
      font-size: 15px; 
      line-height: 1.7; 
      margin-bottom: 25px;
    }
    .highlight-box { 
      background: linear-gradient(135deg, #FFF5F5 0%, #FFEBEB 100%); 
      border-left: 4px solid #E63946; 
      padding: 20px; 
      border-radius: 8px; 
      margin-bottom: 25px;
    }
    .highlight-title { 
      color: #E63946; 
      font-weight: bold; 
      font-size: 14px; 
      margin-bottom: 8px;
    }
    .highlight-text { color: #333; font-size: 14px; }
    .next-steps { margin-bottom: 25px; }
    .next-steps-title { 
      color: #0B1030; 
      font-size: 16px; 
      font-weight: bold; 
      margin-bottom: 15px;
    }
    .step-item { 
      display: flex; 
      align-items: flex-start; 
      margin-bottom: 12px;
      background: #f8f9fa;
      padding: 15px;
      border-radius: 8px;
    }
    .step-number { 
      background: #E63946; 
      color: white; 
      width: 24px; 
      height: 24px; 
      border-radius: 50%; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      font-size: 12px; 
      font-weight: bold; 
      margin-right: 12px; 
      flex-shrink: 0;
    }
    .step-content { font-size: 14px; color: #555; }
    .cta-section { 
      background: #0B1030; 
      padding: 25px; 
      text-align: center; 
      color: white;
    }
    .cta-title { font-size: 16px; font-weight: bold; margin-bottom: 12px; }
    .cta-text { font-size: 14px; opacity: 0.9; margin-bottom: 15px; }
    .whatsapp-btn { 
      display: inline-block; 
      background: #25D366; 
      color: white; 
      text-decoration: none; 
      padding: 14px 30px; 
      border-radius: 25px; 
      font-weight: bold; 
      font-size: 15px;
    }
    .resources { 
      background: #f8f9fa; 
      padding: 25px; 
      margin: 25px 0;
      border-radius: 8px;
    }
    .resources-title { 
      color: #0B1030; 
      font-size: 16px; 
      font-weight: bold; 
      margin-bottom: 15px;
    }
    .resource-link { 
      display: block; 
      color: #E63946; 
      text-decoration: none; 
      margin-bottom: 10px; 
      font-size: 14px;
    }
    .footer { 
      background: #f8f9fa; 
      padding: 25px; 
      text-align: center; 
      font-size: 12px; 
      color: #6c757d;
    }
    .contact-info { 
      margin: 15px 0; 
      padding: 15px; 
      background: white; 
      border-radius: 8px;
    }
    .divider { height: 1px; background: #e0e0e0; margin: 20px 0; }
    @media (max-width: 480px) {
      .content { padding: 25px 20px; }
    }
  </style>
</head>
<body>
  <div class="email-wrapper">
    <!-- Header -->
    <div class="header">
      <div class="logo">${SITE_CONFIG.name}</div>
      <div class="tagline">${SITE_CONFIG.tagline}</div>
    </div>

    <!-- Content -->
    <div class="content">
      <div class="greeting">Hello ${this.escapeHtml(data.fullName.split(' ')[0])},</div>
      
      <div class="message">
        Thank you for reaching out to ${SITE_CONFIG.name}! We have received your inquiry and our team is excited to help you on your study abroad journey.
      </div>

      <div class="highlight-box">
        <div class="highlight-title">What happens next?</div>
        <div class="highlight-text">
          One of our education consultants will review your application and contact you within <strong>24 hours</strong> to schedule your free consultation.
        </div>
      </div>

      <div class="next-steps">
        <div class="next-steps-title">Your Next Steps:</div>
        <div class="step-item">
          <div class="step-number">1</div>
          <div class="step-content">Check your email (and spam folder) for our response within 24 hours</div>
        </div>
        <div class="step-item">
          <div class="step-number">2</div>
          <div class="step-content">Prepare any questions you have about the study abroad process</div>
        </div>
        <div class="step-item">
          <div class="step-number">3</div>
          <div class="step-content">Attend your free 30-minute consultation call</div>
        </div>
      </div>

      <div class="resources">
        <div class="resources-title">Helpful Resources While You Wait:</div>
        <a href="${SITE_CONFIG.url}/services" class="resource-link">📚 Explore Our Services →</a>
        <a href="${SITE_CONFIG.url}/process" class="resource-link">📋 Learn About Our Process →</a>
        <a href="${SITE_CONFIG.url}/study-in-japan" class="resource-link">🇯🇵 Study in Japan Guide →</a>
        <a href="${SITE_CONFIG.url}/testimonials" class="resource-link">💬 Read Student Success Stories →</a>
      </div>

      <div class="contact-info">
        <div style="font-weight: bold; color: #0B1030; margin-bottom: 10px;">Need Immediate Assistance?</div>
        <div style="font-size: 13px; color: #555;">
          WhatsApp: ${SITE_CONFIG.phone.display}<br>
          Email: ${SITE_CONFIG.email.primary}
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="cta-section">
      <div class="cta-title">Connect With Us on WhatsApp</div>
      <div class="cta-text">Get instant answers to your questions</div>
      <a href="${WHATSAPP_URL}" class="whatsapp-btn" target="_blank">💬 Chat With Us Now</a>
    </div>

    <!-- Footer -->
    <div class="footer">
      <div style="margin-bottom: 10px;">
        <strong>${SITE_CONFIG.name}</strong><br>
        ${SITE_CONFIG.email.primary} | ${SITE_CONFIG.phone.display}
      </div>
      <div style="font-size: 11px; opacity: 0.8; margin-bottom: 10px;">
        ${SITE_CONFIG.address.nigeria}<br>
        ${SITE_CONFIG.address.japan}
      </div>
      <div style="margin-top: 15px;">
        <a href="${SITE_CONFIG.social.instagram || '#'}">Instagram</a> | 
        <a href="${SITE_CONFIG.social.facebook || '#'}">Facebook</a> | 
        <a href="${SITE_CONFIG.social.tiktok || '#'}">TikTok</a>
      </div>
      <div style="margin-top: 15px; font-size: 11px; color: #999;">
        © ${new Date().getFullYear()} ${SITE_CONFIG.legalName}. All rights reserved.
      </div>
    </div>
  </div>
</body>
</html>
    `;

    return { subject, html };
  }

  // Send email via API endpoint
  async sendEmail(to: string, subject: string, html: string): Promise<boolean> {
    try {
      // In production, this would call your backend API
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to, subject, html }),
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

      return true;
    } catch (error) {
      console.error('Email sending failed:', error);
      return false;
    }
  }

  // Send contact form submission (admin notification + user confirmation)
  async sendContactFormEmails(data: ContactFormEmailData): Promise<{ adminSent: boolean; userSent: boolean }> {
    // Generate admin notification email
    const adminEmail = this.generateContactFormEmail(data);
    
    // Generate user confirmation email
    const userEmail = this.generateConfirmationEmail(data);

    // Send both emails
    const [adminSent, userSent] = await Promise.all([
      this.sendEmail(SITE_CONFIG.email.primary, adminEmail.subject, adminEmail.html),
      this.sendEmail(data.email, userEmail.subject, userEmail.html),
    ]);

    return { adminSent, userSent };
  }

  // Escape HTML to prevent XSS
  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Export singleton instance
export const emailService = EmailService.getInstance();
