import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bennett_eatery',
  jwtSecret: process.env.JWT_SECRET || 'dev_secret',
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  emailFrom: process.env.EMAIL_FROM || 'Bennett Eatery <no-reply@bennetteatery.local>',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173'
};
