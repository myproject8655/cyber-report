import nodemailer, { SendMailOptions } from "nodemailer";

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

export const sendMail = async (mailOptions: SendMailOptions) => {
  try {
    const transporter = createTransporter();

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: mailOptions.to || process.env.EMAIL_RECIPIENT,
      ...mailOptions,
    });

    console.log("Email sent successfully");
  } catch (error) {
    console.error("Hostinger email sending failed:", error);
    throw error;
  }
};
