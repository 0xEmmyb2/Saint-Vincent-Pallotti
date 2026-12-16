// Sends one test email with the settings in .env.local: npm run mail-test
import nodemailer from "nodemailer";

const { MAIL_USER: user, MAIL_PASS: pass, MAIL_TO: to } = process.env;
if (!user || !pass || !to) {
  console.log("Fill in MAIL_PASS in .env.local first. The README explains how to get it.");
  process.exit(1);
}
try {
  await nodemailer
    .createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user, pass: pass.replace(/\s/g, "") } })
    .sendMail({ from: user, to, subject: "Test from the school website", text: "Email is working. Messages and registrations will arrive here." });
  console.log(`Sent. Check the inbox of ${to}.`);
} catch (e) {
  console.log(e.code === "EAUTH" ? "Gmail refused the password. Use a 16-letter App Password, not the normal one." : `Not sent: ${e.message}`);
  process.exit(1);
}
