const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "anishmanickam78@gmail.com",
        pass: "qrbk ggfn itsn ebji"
      }
    });

    const mailOptions = {
  from: "anishmanickam78@gmail.com",
  to: "anishmanickam78@gmail.com",
  replyTo: email,   // 🔥 important

  subject: "New Message",

  text: `
    Name: ${name}
    Email: ${email}
    Message: ${message}
  `
};

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: "Message sent successfully" });

  } catch (error) {
      console.log("ERROR 👉", error);

    res.status(500).json({ message: "Error sending message" });
  }
});
// start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});