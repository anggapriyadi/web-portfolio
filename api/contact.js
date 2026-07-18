import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { name, email, number, subject, message, honeypot } = req.body;

  if (honeypot) {
    return res.status(400).json({ error: "Spam detected" });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MY_APP_EMAIL,
      pass: process.env.MY_APP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"${name}" <${email}>`,
      to: process.env.MY_APP_EMAIL_RECEIVER,
      subject: `[Portfolio Subject] - ${subject}`,
      replyTo: `${email}`,
      text:
        `Anda menerima pesan baru dari website portofolio.\n\n` +
        `Nama Lengkap: ${name}\n` +
        `Email: ${email}\n` +
        `Nomor HP: ${number}\n` +
        `Subjek: ${subject}\n\n` +
        `Pesan:\n${message}`,
    });

    return res.status(200).send("Success");
  } catch (error) {
    return res
      .status(500)
      .json({ error: "Failed to send email: " + error.message });
  }
}
