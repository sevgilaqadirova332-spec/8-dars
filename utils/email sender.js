const nodemailer = require("nodemailer");

const sendMessage = async (email, code) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "sss.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: "sevgila@.gmail.com",
        pass: "zzzzz",
      },
    });

    return await transporter.sendMail({
      from: "sevgila@.gmail.com",
      to: email,
      subject: "Lesson verification code",
      text: "bu kod tasdiqlash uchun",
      html: `<b>${code}</b>`,
    });
  } catch (error) {
    console.log("Email send error:", error.message);
    throw error;
  }
};

module.exports = sendMessage;