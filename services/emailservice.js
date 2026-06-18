const nodemailer = require("nodemailer");

const mail = async (email, username, subject, message) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email, 
      subject: subject,
      text: message,
      html: `
        <h2>Hello ${username} 👋</h2>
        <p>${message}</p>
      `,
    });

    console.log("Email sent successfully ✅");
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = mail;