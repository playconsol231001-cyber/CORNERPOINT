import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Basic contact endpoint — requires SMTP config in environment variables
app.post('/api/contact', async (req, res) => {
  const data = req.body || {};

  // Use nodemailer if available
  try {
    const nodemailer = await import('nodemailer');
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const from = process.env.FROM_EMAIL || 'no-reply@cornerpointmedia.com';
    const to = process.env.CONTACT_EMAIL || 'info@cornerpointmedia.com';

    const subject = data.type ? `New ${data.type} submission` : 'New contact submission';
    const html = `<pre>${JSON.stringify(data, null, 2)}</pre>`;

    await transporter.sendMail({ from, to, subject, html });
    return res.json({ ok: true });
  } catch (err) {
    console.error('Mail send failed', err);
    // Return an error status so frontend can report the failure
    return res.status(500).json({ ok: false, error: 'Mail send failed', detail: String(err) });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Server listening on http://localhost:${port}`));
