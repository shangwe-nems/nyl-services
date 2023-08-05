import nodemailer from "nodemailer";
import { generateContactEmail } from "./generateContactEmail";
import { generateQuoteEmail } from "./generateQuoteEmail";

const transporter = nodemailer.createTransport({
  host: import.meta.env.VITE_EMAIL_HOST /* import.meta.env.VITE_API_URL; */,
  port: import.meta.env.VITE_EMAIL_PORT,
  secure: true,
  auth: {
    user: import.meta.env.VITE_EMAIL_USER,
    pass: import.meta.env.VITE_EMAIL_PASS,
  },
});

export const emailContact = async ({
  subject,
  full_name,
  verification_code,
}: {
  subject: string;
  full_name: string;
  verification_code: number;
}) => {
  const options = {
    from: "you@example.com",
    to: "user@gmail.com",
    subject: subject,
    html: generateContactEmail({ full_name, verification_code }),
  };

  return await transporter.sendMail(options);
};

export const emailQuote = async ({
  full_name,
  verification_code,
}: {
  full_name: string;
  verification_code: number;
}) => {
  const options = {
    from: "you@example.com",
    to: "user@gmail.com",
    subject: "Demande de Quotation",
    html: generateQuoteEmail({ full_name, verification_code }),
  };

  return await transporter.sendMail(options);
};
