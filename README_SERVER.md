Server setup (local)

This project includes a small Express server scaffold to accept form submissions and relay them via SMTP to info@cornerpointmedia.com.

1) Install dependencies (run in project root):

```
npm install nodemailer
```

2) Provide SMTP configuration via environment variables (create a `.env` file):

```
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
FROM_EMAIL=no-reply@yourdomain.com
CONTACT_EMAIL=info@cornerpointmedia.com
PORT=4000
```

3) Start the server:

```
npm run start:server
```

Notes:
- The server endpoint is `POST /api/contact` and expects a JSON payload. The server will attempt to send an email using nodemailer; on failure it returns a success notice but logs the error.
- For production, deploy this server behind proper auth and add server-side captcha validation to avoid abuse.

*** End README_SERVER.md