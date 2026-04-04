# Study Bridge Backend API

Email service backend for Study Bridge Consulting contact form.

## Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your SMTP credentials
   ```

3. **Start server:**
   ```bash
   npm run dev    # Development with nodemon
   npm start      # Production
   ```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/send-email` | POST | Send single email |
| `/api/send-contact-emails` | POST | Send admin + user emails |
| `/api/health` | GET | Health check |

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `3001` |
| `SMTP_HOST` | SMTP server host | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP server port | `587` |
| `SMTP_SECURE` | Use TLS | `false` |
| `SMTP_USER` | SMTP username | `admin@consultstudybridge.com` |
| `SMTP_PASS` | SMTP password | `your_app_password` |

## Gmail Setup

1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password at: https://myaccount.google.com/apppasswords
3. Use the 16-character password in `SMTP_PASS`

## Testing

```bash
curl -X POST http://localhost:3001/api/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "test@example.com",
    "subject": "Test Email",
    "html": "<h1>Hello from Study Bridge</h1>"
  }'
```
