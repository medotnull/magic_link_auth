import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMPT_PORT),
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export async function  sendMagicLinkEmail(to: string, link: string) {
    await transporter.sendMail({
        from: '"Auth App" <no-reply@example.com>',
        to, 
        subject: 'Your login link',
        text: `Click here to sign in: ${link}`,
        html: `<p>Click here to sign in:</p><p><a href="${link}">${link}</a></p>`,
    });
}