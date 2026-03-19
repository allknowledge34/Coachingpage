import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Admission Form",
      html: `
  <h2>🎓 New Student Application</h2>

  <p><b>👤 Name:</b> ${data.firstName} ${data.lastName}</p>
  <p><b>📧 Email:</b> ${data.email}</p>
  <p><b>📱 Phone:</b> ${data.phone}</p>
  <p><b>🏠 Address:</b> ${data.address}</p>
  <p><b>🎓 Education:</b> ${data.education}</p>
  <p><b>📘 Course:</b> ${data.course}</p>

  <p><b>📝 Message:</b><br/>${data.message}</p>

  <hr/>
  <p><b>✔ Terms Accepted:</b> ${data.agreeToTerms ? "Yes" : "No"}</p>
`,
    };

    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
    });
  } catch (error) {
    console.error("EMAIL ERROR:", error);
    return new Response(JSON.stringify({ success: false }), {
      status: 500,
    });
  }
}