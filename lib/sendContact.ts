'use server';
import nodemailer from 'nodemailer';
export type ContactPayload = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
};
export async function sendContact(payload: ContactPayload) {
  const {
    GMAIL_USER: user,
    GMAIL_APP_PASSWORD: pass,
    CONTACT_TO: to,
  } = process.env;
  if (!user || !pass || !to || !payload) return false;
  const { firstName, lastName, email, message } = payload;
  if (
    [firstName, lastName].some((n) => typeof n !== 'string' || n.length > 60) ||
    typeof message !== 'string' ||
    !message.trim() ||
    message.length > 2000 ||
    typeof email !== 'string' ||
    email.length > 120 ||
    !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)
  )
    return false;
  const mail = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
  await mail.sendMail({
    from: user,
    to,
    replyTo: email,
    subject: 'Portfolio inquiry',
    text: [firstName + ' ' + lastName, email, '', message].join('\n'),
  });
  return true;
}
