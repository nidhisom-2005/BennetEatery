import nodemailer from 'nodemailer';
import { env } from '../config/env';

const hasSmtpConfig = env.smtpHost && env.smtpUser && env.smtpPass;

const transporter = hasSmtpConfig
  ? nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpPort === 465,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass
      }
    })
  : null;

export const sendEmail = async (to: string, subject: string, text: string) => {
  if (!transporter) {
    console.log('[Email skipped] Missing SMTP config:', { to, subject, text });
    return;
  }

  await transporter.sendMail({
    from: env.emailFrom,
    to,
    subject,
    text
  });
};
